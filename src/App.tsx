import { useState } from "react";
import AddTodoForm from "./components/AddTodoForm";
import FilterTabs, { type Filter } from "./components/FilterTabs";
import TodoList from "./components/TodoList";
import TodoSummary from "./components/TodoSummary";
import useTodos from "./hooks/useTodos";

function App() {
  const {
    todos,
    loading,
    error,
    pendingIds,
    addTodo,
    setTodoCompleted,
    editTodoTitle,
    deleteTodo,
    deleteAllCompletedTodos,
    dismissError,
  } = useTodos();

  const [filter, setFilter] = useState<Filter>("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <main className="py-10 h-screen space-y-5 overflow-y-auto">
      <h1 className="font-black text-3xl text-center">Your ToDos</h1>
      <div className="max-w-lg mx-auto bg-slate-100 rounded-md p-5 space-y-6">
        <AddTodoForm onSubmit={addTodo} />

        {error && (
          <div className="flex items-center justify-between gap-3 rounded-md bg-amber-100 px-3 py-2 text-sm text-amber-800">
            <span>{error}</span>
            <button onClick={dismissError} className="font-medium hover:underline">
              Dismiss
            </button>
          </div>
        )}

        <FilterTabs value={filter} onChange={setFilter} />

        {loading ? (
          <p className="text-center text-sm text-gray-500">Loading todos…</p>
        ) : (
          <TodoList
            todos={filteredTodos}
            pendingIds={pendingIds}
            onCompletedChange={setTodoCompleted}
            onEdit={editTodoTitle}
            onDelete={deleteTodo}
          />
        )}
      </div>
      <TodoSummary todos={todos} deleteAllCompleted={deleteAllCompletedTodos} />
    </main>
  );
}

export default App;
