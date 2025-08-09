"use client";

import { useState } from "react";
import { Todo, TodoStatus } from "@/lib/types";
import { TodoItem } from "./TodoItem";
import { useTodos } from "@/hooks/useTodos";

interface TodoListProps {
  onTodoClick: (todo: Todo) => void;
  onAddClick?: () => void;
}

export const TodoList = ({ onTodoClick, onAddClick }: TodoListProps) => {
  const { todos, loading, toggleTodo, getFilteredTodos, getStats } = useTodos();
  const [filter, setFilter] = useState<TodoStatus>("all");

  const filteredTodos = getFilteredTodos(filter);
  const stats = getStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-[var(--color-textSecondary)]">Loading...</div>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-[var(--color-textSecondary)] text-lg mb-2">No todos yet</div>
        <div className="text-[var(--color-textSecondary)] text-sm mb-6">Click the + button to add your first todo</div>
        <button
          type="button"
          onClick={onAddClick}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)] text-white rounded-md hover:bg-[var(--color-primary)]/90 transition-colors duration-200"
          style={{
            borderRadius: "var(--border-radius-md)",
            fontFamily: "var(--font-family)",
            fontSize: "var(--font-size-sm)",
            fontWeight: "var(--font-weight-medium)",
          }}
        >
          Add Todo
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-4 text-sm">
          <span className="text-[var(--color-textSecondary)]">
            Total: <span className="text-[var(--color-text)] font-medium">{stats.total}</span>
          </span>
          <span className="text-[var(--color-textSecondary)]">
            Active: <span className="text-[var(--color-text)] font-medium">{stats.active}</span>
          </span>
          <span className="text-[var(--color-textSecondary)]">
            Completed: <span className="text-[var(--color-text)] font-medium">{stats.completed}</span>
          </span>
        </div>

        <div className="flex gap-2">
          {(["all", "active", "completed"] as TodoStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 ${filter === status ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-surface)] text-[var(--color-textSecondary)] hover:text-[var(--color-text)] hover:bg-[var(--color-primary)]/10"}`}
              style={{
                borderRadius: "var(--border-radius-md)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--font-size-sm)",
                fontWeight: "var(--font-weight-medium)",
              }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Todo Items */}
      <div className="space-y-3">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onClick={onTodoClick} />
        ))}
      </div>

      {filteredTodos.length === 0 && todos.length > 0 && (
        <div className="text-center py-8">
          <div className="text-[var(--color-textSecondary)]">No {filter} todos found</div>
        </div>
      )}
    </div>
  );
};
