import { useState, useEffect, useCallback } from "react";

const BASE_URL = "https://dummyjson.com";
export const USER_ID = 1;

const requestTodos = async (limit = 10) => {
  const response = await fetch(`${BASE_URL}/todos?limit=${limit}`);
  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }
  const data = await response.json();
  return data.todos.map((todo) => ({
    id: todo.id,
    text: todo.todo,
    completed: todo.completed,
    isEditing: false,
    archived: false,
    userId: todo.userId,
  }));
};

export const useTodoApi = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    const loadInitialTodos = async () => {
      try {
        const adaptedTodos = await requestTodos(10);
        if (!isCancelled) {
          setTodos(adaptedTodos);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message);
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    loadInitialTodos();

    return () => {
      isCancelled = true;
    };
  }, []);

  const refetch = useCallback(async (limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      const adaptedTodos = await requestTodos(limit);
      setTodos(adaptedTodos);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTodo = async (text) => {
    try {
      setError(null);
      const response = await fetch(`${BASE_URL}/todos/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ todo: text, completed: false, userId: USER_ID }),
      });
      if (!response.ok) {
        throw new Error(`Erreur lors de l'ajout : ${response.status}`);
      }
      const data = await response.json();
      const maxId = todos.reduce(
        (max, todo) => Math.max(max, Number(todo.id) || 0),
        0,
      );
      const newTodo = {
        id: maxId + 1,
        text: data.todo,
        completed: data.completed,
        isEditing: false,
        archived: false,
        userId: data.userId,
      };
      setTodos((prev) => [...prev, newTodo]);
      return newTodo;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateTodo = async (id, updates) => {
    try {
      setError(null);
      const apiPayload = {};
      if (updates.text !== undefined) {
        apiPayload.todo = updates.text;
      }
      if (updates.completed !== undefined) {
        apiPayload.completed = updates.completed;
      }

      const response = await fetch(`${BASE_URL}/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apiPayload),
      });

      if (!response.ok && response.status !== 404) {
        throw new Error(`Erreur lors de la mise à jour : ${response.status}`);
      }

      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo)),
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteTodo = async (id) => {
    try {
      setError(null);
      const response = await fetch(`${BASE_URL}/todos/${id}`, {
        method: "DELETE",
      });

      if (!response.ok && response.status !== 404) {
        throw new Error(`Erreur lors de la suppression : ${response.status}`);
      }

      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const setTodoArchived = (id, archived) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, archived } : todo)),
    );
  };

  return {
    todos,
    loading,
    error,
    addTodo,
    updateTodo,
    deleteTodo,
    setTodoArchived,
    refetch,
  };
};