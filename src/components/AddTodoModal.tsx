"use client";

import { useState, useEffect, useRef } from "react";
import { TodoFormData } from "@/lib/types";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { gsap } from "gsap";

interface AddTodoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (formData: TodoFormData) => void;
}

export const AddTodoModal = ({ isOpen, onClose, onAdd }: AddTodoModalProps) => {
  const [text, setText] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Animate overlay
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });

      // Animate modal
      gsap.fromTo(modalRef.current, { opacity: 0, scale: 0.8, y: -20 }, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power2.out" });

      // Focus input
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      // Animate out
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });

      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.8,
        y: -20,
        duration: 0.3,
        ease: "power2.in",
      });
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd({ text: text.trim() });
      setText("");
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      e.preventDefault();
      if (text.trim()) {
        onAdd({ text: text.trim() });
        onClose();
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  const handleClose = () => {
    setText("");
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div ref={overlayRef} className="fixed inset-0 bg-black/50 z-40 opacity-0" onClick={handleClose} />

      {/* Modal */}
      <div ref={modalRef} className="fixed inset-0 z-50 flex items-center justify-center p-4 opacity-0">
        <div className="w-full max-w-md bg-[var(--color-surface)] rounded-lg shadow-[var(--shadow-xl)] border border-[var(--color-border)]">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[var(--color-border)]">
            <h2
              className="text-xl font-semibold text-[var(--color-text)]"
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--font-size-xl)",
                fontWeight: "var(--font-weight-semibold)",
              }}
            >
              Add New Todo
            </h2>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-[var(--color-primary)] hover:text-white transition-colors duration-200"
              style={{
                borderRadius: "var(--border-radius-full)",
              }}
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="todo-text"
                  className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: "var(--font-weight-medium)",
                  }}
                >
                  Todo Text
                </label>
                <textarea
                  ref={inputRef}
                  id="todo-text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full p-3 border border-[var(--color-border)] rounded-lg bg-[var(--color-background)] text-[var(--color-text)] resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
                  rows={4}
                  placeholder="Enter your todo..."
                  required
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-base)",
                    fontWeight: "var(--font-weight-normal)",
                    borderRadius: "var(--border-radius-lg)",
                    borderWidth: "var(--border-width)",
                    borderStyle: "solid",
                  }}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={!text.trim()}
                  className="flex-1 px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary)]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  style={{
                    borderRadius: "var(--border-radius-lg)",
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: "var(--font-weight-medium)",
                  }}
                >
                  Add Todo
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 border border-[var(--color-border)] text-[var(--color-text)] rounded-lg hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors duration-200"
                  style={{
                    borderRadius: "var(--border-radius-lg)",
                    borderWidth: "var(--border-width)",
                    borderStyle: "solid",
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: "var(--font-weight-medium)",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
