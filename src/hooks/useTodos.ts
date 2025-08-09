"use client";

import { useState, useEffect, useCallback } from "react";
import { Todo, TodoFormData } from "@/lib/types";

const STORAGE_KEY = "todos";

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  // Load todos from localStorage
  const loadTodos = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsedTodos = JSON.parse(stored).map((todo: { id: string; text: string; completed: boolean; createdAt: string; updatedAt: string }) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          updatedAt: new Date(todo.updatedAt),
        }));
        setTodos(parsedTodos);
      }
    } catch (error) {
      console.error("Error loading todos:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save todos to localStorage
  const saveTodos = useCallback((newTodos: Todo[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos));
    } catch (error) {
      console.error("Error saving todos:", error);
    }
  }, []);

  // Load todos on mount
  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  // Add new todo
  const addTodo = useCallback(
    (formData: TodoFormData) => {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        text: formData.text.trim(),
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const newTodos = [newTodo, ...todos];
      setTodos(newTodos);
      saveTodos(newTodos);
    },
    [todos, saveTodos]
  );

  // Toggle todo completion
  const toggleTodo = useCallback(
    (id: string) => {
      const newTodos = todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed, updatedAt: new Date() } : todo));
      setTodos(newTodos);
      saveTodos(newTodos);
    },
    [todos, saveTodos]
  );

  // Update todo text
  const updateTodo = useCallback(
    (id: string, text: string) => {
      const newTodos = todos.map((todo) => (todo.id === id ? { ...todo, text: text.trim(), updatedAt: new Date() } : todo));
      setTodos(newTodos);
      saveTodos(newTodos);
    },
    [todos, saveTodos]
  );

  // Delete todo
  const deleteTodo = useCallback(
    (id: string) => {
      const newTodos = todos.filter((todo) => todo.id !== id);
      setTodos(newTodos);
      saveTodos(newTodos);
    },
    [todos, saveTodos]
  );

  // Get todo by id
  const getTodoById = useCallback(
    (id: string) => {
      return todos.find((todo) => todo.id === id);
    },
    [todos]
  );

  // Get filtered todos
  const getFilteredTodos = useCallback(
    (status: "all" | "active" | "completed") => {
      switch (status) {
        case "active":
          return todos.filter((todo) => !todo.completed);
        case "completed":
          return todos.filter((todo) => todo.completed);
        default:
          return todos;
      }
    },
    [todos]
  );

  // Get stats
  const getStats = useCallback(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [todos]);

  return {
    todos,
    loading,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    getTodoById,
    getFilteredTodos,
    getStats,
  };
};
