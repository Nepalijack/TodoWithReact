import { useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import type { Todo } from "../types/todos";

interface TodoItemProps {
  todo: Todo;
  pending?: boolean;
  onCompletedChange: (id: number, completed: boolean) => void;
  onEdit: (id: number, title: string) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({
  todo,
  pending,
  onCompletedChange,
  onEdit,
  onDelete,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);

  function startEditing() {
    setDraftTitle(todo.title);
    setIsEditing(true);
  }

  function commitEdit() {
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== todo.title) {
      onEdit(todo.id, trimmed);
    }
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraftTitle(todo.title);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <div className="flex items-center gap-1">
        <input
          autoFocus
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitEdit();
            if (e.key === "Escape") cancelEdit();
          }}
          className="grow rounded-md border border-gray-400 bg-white p-2"
        />
        <button onClick={commitEdit} className="p-2" aria-label="Save todo">
          <Check size={20} className="text-green-600" />
        </button>
        <button onClick={cancelEdit} className="p-2" aria-label="Cancel edit">
          <X size={20} className="text-gray-500" />
        </button>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-1 ${pending ? "opacity-60" : ""}`}>
      <label className="flex grow items-center gap-2 rounded-md border border-gray-400 bg-white p-2 hover:bg-slate-50">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => onCompletedChange(todo.id, e.target.checked)}
          className="scale-125"
        />
        <span className={todo.completed ? "line-through text-gray-400" : ""}>
          {todo.title}
        </span>
      </label>
      <button onClick={startEditing} className="p-2" aria-label="Edit todo">
        <Pencil size={18} className="text-gray-500" />
      </button>
      <button onClick={() => onDelete(todo.id)} className="p-2" aria-label="Delete todo">
        <Trash2 size={20} className="text-gray-500" />
      </button>
    </div>
  );
}
