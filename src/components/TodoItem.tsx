"use client";

import { Todo } from "@/lib/types";
import { CheckIcon } from "@heroicons/react/24/outline";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onClick: (todo: Todo) => void;
}

export const TodoItem = ({ todo, onToggle, onClick }: TodoItemProps) => {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (itemRef.current) {
      gsap.fromTo(itemRef.current, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" });
    }
  }, []);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle(todo.id);
  };

  const handleClick = () => {
    onClick(todo);
  };

  return (
    <div
      ref={itemRef}
      onClick={handleClick}
      className="group cursor-pointer p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg hover:shadow-[var(--shadow-md)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
      style={{
        borderRadius: "var(--border-radius-lg)",
        borderWidth: "var(--border-width)",
        borderStyle: "solid",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={handleToggle}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 border-[var(--color-border)] flex items-center justify-center transition-all duration-200 hover:scale-110 ${todo.completed ? "bg-[var(--color-success)] border-[var(--color-success)]" : "hover:border-[var(--color-primary)]"}`}
          style={{
            borderRadius: "var(--border-radius-full)",
            borderWidth: "var(--border-width)",
            borderStyle: "solid",
          }}
        >
          {todo.completed && <CheckIcon className="w-4 h-4 text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          <p
            className={`text-[var(--color-text)] transition-all duration-200 ${todo.completed ? "line-through text-[var(--color-textSecondary)]" : ""}`}
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-base)",
              fontWeight: "var(--font-weight-normal)",
            }}
          >
            {todo.text}
          </p>

          <p
            className="text-xs text-[var(--color-textSecondary)] mt-1"
            style={{
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-xs)",
              fontWeight: "var(--font-weight-normal)",
            }}
          >
            {todo.createdAt.toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};
