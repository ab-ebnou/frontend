import { useState, useEffect } from "react";

const BASE_URL = "https://dummyjson.com";
export const USER_ID = 1;

export const useTodoApi = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = async (limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${BASE_URL}/todos?limit=${limit}`);
      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }
      const data = await response.json();
      const adaptedTodos = data.todos.map((todo) => ({
        id: todo.id,
        text: todo.todo,
        completed: todo.completed,
        isEditing: false,
        archived: false,
        userId: todo.userId,
      }));
      setTodos(adaptedTodos);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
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
      const maxId = todos.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0);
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
      if (updates.text !== undefined) apiPayload.todo = updates.text;
      if (updates.completed !== undefined) apiPayload.completed = updates.completed;

      const response = await fetch(`${BASE_URL}/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apiPayload),
      });

      if (!response.ok && response.status !== 404) {
        throw new Error(`Erreur lors de la mise à jour : ${response.status}`);
      }

      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo))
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

  return {
    todos,
    loading,
    error,
    addTodo,
    updateTodo,
    deleteTodo,
    refetch: fetchTodos,
  };
};