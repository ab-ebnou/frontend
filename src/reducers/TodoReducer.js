export const TODO_ACTIONS = {
  ADD: "ADD",
  UPDATE: "UPDATE",
  DELETE: "DELETE",
  TOGGLE: "TOGGLE",
  START_EDIT: "START_EDIT",
  CANCEL_EDIT: "CANCEL_EDIT",
  SET_TODOS: "SET_TODOS",
  SET_FILTER: "SET_FILTER",
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  ARCHIVE: "ARCHIVE",
  RESTORE: "RESTORE",
};

export const initialState = {
  todos: [],
  filter: "all", // "all" | "active" | "completed"
  loading: false,
  error: null,
};

export const todoReducer = (state, action) => {
  switch (action.type) {
    case TODO_ACTIONS.SET_TODOS:
      return { ...state, todos: action.payload };

    case TODO_ACTIONS.ADD:
      return { ...state, todos: [...state.todos, action.payload] };

    case TODO_ACTIONS.UPDATE:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, ...action.payload.updates, isEditing: false }
            : todo
        ),
      };

    case TODO_ACTIONS.DELETE:
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case TODO_ACTIONS.TOGGLE:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

    case TODO_ACTIONS.START_EDIT:
      return {
        ...state,
        todos: state.todos.map((todo) => ({
          ...todo,
          isEditing: todo.id === action.payload,
        })),
      };

    case TODO_ACTIONS.CANCEL_EDIT:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload ? { ...todo, isEditing: false } : todo
        ),
      };

    case TODO_ACTIONS.ARCHIVE:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, archived: true, isEditing: false }
            : todo
        ),
      };

    case TODO_ACTIONS.RESTORE:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload ? { ...todo, archived: false } : todo
        ),
      };

    case TODO_ACTIONS.SET_FILTER:
      return { ...state, filter: action.payload };

    case TODO_ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };

    case TODO_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
};