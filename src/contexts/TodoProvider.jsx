import { useEffect, useReducer, useRef } from "react";
import {
  TODO_ACTIONS,
  todoReducer,
  initialState as todoInitialState,
} from "../reducers/TodoReducer";
import { useTodoApi } from "../hooks/useTodoApi";
import { TodoContext } from "./TodoContext";

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, todoInitialState);
  const hasInitializedRef = useRef(false);

  const {
    todos: apiTodos,
    loading: apiLoading,
    error: apiError,
    addTodo: apiAddTodo,
    updateTodo: apiUpdateTodo,
    deleteTodo: apiDeleteTodo,
    setTodoArchived: apiSetTodoArchived,
    refetch: apiRefetch,
  } = useTodoApi();

  useEffect(() => {
    dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: apiLoading });
  }, [apiLoading]);

  useEffect(() => {
    dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: apiError });
  }, [apiError]);

  useEffect(() => {
    if (!hasInitializedRef.current && apiTodos.length > 0) {
      hasInitializedRef.current = true;
      dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
    }
  }, [apiTodos]);

  const rollbackWithError = (err) => {
    dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
    dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
  };

  const actions = {
    addTodo: async (text) => {
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      try {
        const createdTodo = await apiAddTodo(text);
        dispatch({ type: TODO_ACTIONS.ADD, payload: createdTodo });
      } catch (err) {
        rollbackWithError(err);
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },

    toggleTodo: async (id) => {
      const target = state.todos.find((todo) => todo.id === id);
      if (!target) {
        return;
      }

      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      dispatch({ type: TODO_ACTIONS.TOGGLE, payload: id });

      try {
        await apiUpdateTodo(id, { completed: !target.completed });
      } catch (err) {
        rollbackWithError(err);
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },

    saveTodo: async (id, newText) => {
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      dispatch({
        type: TODO_ACTIONS.UPDATE,
        payload: { id, updates: { text: newText } },
      });

      try {
        await apiUpdateTodo(id, { text: newText });
      } catch (err) {
        rollbackWithError(err);
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },

    deleteTodo: async (id) => {
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      dispatch({ type: TODO_ACTIONS.DELETE, payload: id });

      try {
        await apiDeleteTodo(id);
      } catch (err) {
        rollbackWithError(err);
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },

    startEdit: (id) => {
      dispatch({ type: TODO_ACTIONS.START_EDIT, payload: id });
    },

    cancelEdit: (id) => {
      dispatch({ type: TODO_ACTIONS.CANCEL_EDIT, payload: id });
    },

    setFilter: (filter) => {
      dispatch({ type: TODO_ACTIONS.SET_FILTER, payload: filter });
    },

    archiveTodo: (id) => {
      apiSetTodoArchived(id, true);
      dispatch({ type: TODO_ACTIONS.ARCHIVE, payload: id });
    },

    restoreTodo: (id) => {
      apiSetTodoArchived(id, false);
      dispatch({ type: TODO_ACTIONS.RESTORE, payload: id });
    },

    refetch: async () => {
      hasInitializedRef.current = false;
      await apiRefetch();
    },
  };

  const selectors = {
    getTodos: () => {
      const visibleTodos = state.todos.filter((todo) => !todo.archived);
      switch (state.filter) {
        case "active":
          return visibleTodos.filter((todo) => !todo.completed);
        case "completed":
          return visibleTodos.filter((todo) => todo.completed);
        default:
          return visibleTodos;
      }
    },

    getArchivedTodos: () => {
      return state.todos.filter((todo) => todo.archived);
    },

    getStats: () => {
      const visibleTodos = state.todos.filter((todo) => !todo.archived);
      const total = visibleTodos.length;
      const completed = visibleTodos.filter((todo) => todo.completed).length;
      const active = total - completed;
      return { total, active, completed };
    },
  };

  return (
    <TodoContext.Provider value={{ state, actions, selectors }}>
      {children}
    </TodoContext.Provider>
  );
};