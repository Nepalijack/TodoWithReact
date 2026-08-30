import type { Todo } from "../types/todos";

// JSONPlaceholder is a public fake REST API: it accepts GET/POST/PATCH/DELETE
// and responds as if they succeeded, but nothing is actually persisted
// server-side (POST always echoes back id: 201, for example). It's used here
// purely to exercise a real async API layer — network requests, loading
// states, error handling — without needing a real backend. Swap BASE_URL
// (and drop the id workaround note above) for a real API when one exists.
const BASE_URL = "https://jsonplaceholder.typicode.com/todos";

interface RemoteTodo {
  id: number;
  title: string;
  completed: boolean;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchInitialTodos(limit = 5): Promise<Todo[]> {
  const response = await fetch(`${BASE_URL}?_limit=${limit}`);
  const data = await handleResponse<RemoteTodo[]>(response);
  return data.map((item) => ({
    id: item.id,
    title: item.title,
    completed: item.completed,
  }));
}

export async function createTodoRemote(title: string): Promise<void> {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, completed: false, userId: 1 }),
  });
  await handleResponse(response);
}

export async function updateTodoRemote(
  id: number,
  changes: Partial<Pick<Todo, "title" | "completed">>
): Promise<void> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  await handleResponse(response);
}

export async function deleteTodoRemote(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  await handleResponse(response);
}
