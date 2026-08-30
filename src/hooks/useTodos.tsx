import { useEffect, useRef, useState } from "react";
import { dummyData } from "../data/todos";
import type { Todo } from "../types/todos";
import {
  createTodoRemote,
  deleteTodoRemote,
  fetchInitialTodos,
  updateTodoRemote,
} from "../api/todosApi";

const STORAGE_KEY = "todos";

function readStoredTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Todo[]) : [];
  } catch {
    return [];
  }
}

export default function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => readStoredTodos());
  const [loading, setLoading] = useState(() => readStoredTodos().length === 0);
  const [error, setError] = useState<string | null>(null);
  const [pendingIds, setPendingIds] = useState<Set<number>>(new Set());
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // On first load with nothing saved yet, seed the list from a real API
  // call instead of static data, so loading/error states are genuine.
  useEffect(() => {
    if (hasFetchedRef.current) return;
    hasFetchedRef.current = true;

    if (readStoredTodos().length > 0) return;

    fetchInitialTodos()
      .then((remoteTodos) => setTodos(remoteTodos))
      .catch(() => {
        setError("Couldn't reach the server — showing sample todos instead.");
        setTodos(dummyData);
      })
      .finally(() => setLoading(false));
  }, []);

  function trackPending(id: number, task: Promise<void>) {
    setPendingIds((prev) => new Set(prev).add(id));
    task
      .catch(() => {
        setError("Couldn't sync that change with the server — it's kept locally for now.");
      })
      .finally(() => {
        setPendingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      });
  }

  function setTodoCompleted(id: number, completed: boolean) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, completed } : todo))
    );
    trackPending(id, updateTodoRemote(id, { completed }));
  }

  function editTodoTitle(id: number, title: string) {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, title: trimmed } : todo))
    );
    trackPending(id, updateTodoRemote(id, { title: trimmed }));
  }

  function addTodo(title: string) {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
    trackPending(newTodo.id, createTodoRemote(title));
  }

  function deleteTodo(id: number) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    trackPending(id, deleteTodoRemote(id));
  }

  function deleteAllCompletedTodos() {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  }

  function dismissError() {
    setError(null);
  }

  return {
    todos,
    loading,
    error,
    pendingIds,
    setTodoCompleted,
    editTodoTitle,
    addTodo,
    deleteTodo,
    deleteAllCompletedTodos,
    dismissError,
  };
}
