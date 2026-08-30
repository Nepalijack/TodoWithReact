import TodoItem from "./TodoItem";
import type { Todo } from "../types/todos";

interface TodoListProps {
  todos: Todo[];
  pendingIds: Set<number>;
  onCompletedChange: (id: number, completed: boolean) => void;
  onEdit: (id: number, title: string) => void;
  onDelete: (id: number) => void;
}

export default function TodoList({
  todos,
  pendingIds,
  onCompletedChange,
  onEdit,
  onDelete,
}: TodoListProps) {
  const todosSorted = [...todos].sort((a, b) => {
    if (a.completed === b.completed) {
      return b.id - a.id;
    }
    return a.completed ? 1 : -1;
  });
  return (
    <>
      <div className="space-y-2">
        {todosSorted.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            pending={pendingIds.has(todo.id)}
            onCompletedChange={onCompletedChange}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
      {todos.length === 0 && (
        <p className="text-center text-sm text-gray-500">
          Nothing here. Add a todo above or check a different filter.
        </p>
      )}
    </>
  );
}
