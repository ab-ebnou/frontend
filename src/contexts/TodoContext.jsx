import React, { createContext, useContext, useEffect, useReducer } from "react";
import {
  TODO_ACTIONS,
  todoReducer,
  initialState as todoInitialState,
} from "../reducers/TodoReducer";
import { useTodoApi } from "../hooks/useTodoApi";

const TodoContext = createContext();

export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodoContext must be used within TodoProvider");
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, todoInitialState);
  const {
    todos: apiTodos,
    loading: apiLoading,
    error: apiError,
    addTodo: apiAddTodo,
    updateTodo: apiUpdateTodo,
    deleteTodo: apiDeleteTodo,
  } = useTodoApi();

  // Synchronisation initiale depuis l'API
  useEffect(() => {
    dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: apiLoading });
  }, [apiLoading]);

  useEffect(() => {
    if (apiError) {
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: apiError });
    }
  }, [apiError]);

  useEffect(() => {
    if (apiTodos.length > 0 && state.todos.length === 0) {
      dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
    }
  }, [apiTodos]);

  const actions = {
    addTodo: async (text) => {
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      try {
        const createdTodo = await apiAddTodo(text);
        dispatch({ type: TODO_ACTIONS.ADD, payload: createdTodo });
      } catch (err) {
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
      } finally {
        dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
      }
    },

    toggleTodo: async (id) => {
      const target = state.todos.find((t) => t.id === id);
      if (!target) return;

      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
      dispatch({ type: TODO_ACTIONS.TOGGLE, payload: id });

      try {
        await apiUpdateTodo(id, { completed: !target.completed });
      } catch (err) {
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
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
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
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
        dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
        dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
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
      dispatch({ type: TODO_ACTIONS.ARCHIVE, payload: id });
    },

    restoreTodo: (id) => {
      dispatch({ type: TODO_ACTIONS.RESTORE, payload: id });
    },
  };

  const selectors = {
    getTodos: () => {
      const activeTodos = state.todos.filter((todo) => !todo.archived);
      switch (state.filter) {
        case "active":
          return activeTodos.filter((todo) => !todo.completed);
        case "completed":
          return activeTodos.filter((todo) => todo.completed);
        default:
          return activeTodos;
      }
    },

    getArchivedTodos: () => {
      return state.todos.filter((todo) => todo.archived);
    },

    getStats: () => {
      const visibleTodos = state.todos.filter((todo) => !todo.archived);
      const total = visibleTodos.length;
      const completed = visibleTodos.filter((t) => t.completed).length;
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