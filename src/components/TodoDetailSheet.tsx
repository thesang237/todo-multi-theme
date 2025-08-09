"use client";

import { useState, useEffect, useRef } from "react";
import { Todo } from "@/lib/types";
import { XMarkIcon, TrashIcon } from "@heroicons/react/24/outline";
import { gsap } from "gsap";

interface TodoDetailSheetProps {
  todo: Todo | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export const TodoDetailSheet = ({ todo, isOpen, onClose, onUpdate, onDelete }: TodoDetailSheetProps) => {
  const [text, setText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (todo) {
      setText(todo.text);
      setIsEditing(false);
    }
  }, [todo]);

  useEffect(() => {
    if (isOpen && todo) {
      // Animate overlay
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });

      // Animate sheet
      gsap.fromTo(sheetRef.current, { y: "100%" }, { y: 0, duration: 0.4, ease: "power2.out" });

      // Focus input if editing
      if (isEditing && inputRef.current) {
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    } else {
      // Animate out
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
      });

      gsap.to(sheetRef.current, {
        y: "100%",
        duration: 0.3,
        ease: "power2.in",
      });
    }
  }, [isOpen, todo, isEditing]);

  const handleSave = () => {
    if (todo && text.trim()) {
      onUpdate(todo.id, text);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (todo) {
      onDelete(todo.id);
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleSave();
    } else if (e.key === "Escape") {
      setIsEditing(false);
      setText(todo?.text || "");
    }
  };

  if (!todo) return null;

  return (
    <>
      {/* Overlay */}
      <div ref={overlayRef} className="fixed inset-0 bg-black/50 z-40 opacity-0" onClick={onClose} />

      {/* Bottom Sheet */}
      <div
        ref={sheetRef}
        className="fixed bottom-0 left-0 right-0 bg-[var(--color-surface)] border-t border-[var(--color-border)] z-50 transform translate-y-full"
        style={{
          borderTopWidth: "var(--border-width)",
          borderTopStyle: "solid",
        }}
      >
        <div className="p-6 max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-xl font-semibold text-[var(--color-text)]"
              style={{
                fontFamily: "var(--font-family)",
                fontSize: "var(--font-size-xl)",
                fontWeight: "var(--font-weight-semibold)",
              }}
            >
              {isEditing ? "Edit Todo" : "Todo Details"}
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[var(--color-primary)] hover:text-white transition-colors duration-200"
              style={{
                borderRadius: "var(--border-radius-full)",
              }}
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="space-y-4">
            {isEditing ? (
              <div className="space-y-3">
                <textarea
                  ref={inputRef}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full p-3 border border-[var(--color-border)] rounded-lg bg-[var(--color-background)] text-[var(--color-text)] resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
                  rows={4}
                  placeholder="Enter todo text..."
                  style={{
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-base)",
                    fontWeight: "var(--font-weight-normal)",
                    borderRadius: "var(--border-radius-lg)",
                    borderWidth: "var(--border-width)",
                    borderStyle: "solid",
                  }}
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleSave}
                    disabled={!text.trim()}
                    className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary)]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                    style={{
                      borderRadius: "var(--border-radius-lg)",
                      fontFamily: "var(--font-family)",
                      fontSize: "var(--font-size-sm)",
                      fontWeight: "var(--font-weight-medium)",
                    }}
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setText(todo.text);
                    }}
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
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-[var(--color-background)] rounded-lg border border-[var(--color-border)]">
                  <p
                    className="text-[var(--color-text)] leading-relaxed"
                    style={{
                      fontFamily: "var(--font-family)",
                      fontSize: "var(--font-size-base)",
                      fontWeight: "var(--font-weight-normal)",
                    }}
                  >
                    {todo.text}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-sm text-[var(--color-textSecondary)]">
                  <span>Created: {todo.createdAt.toLocaleDateString()}</span>
                  <span>Updated: {todo.updatedAt.toLocaleDateString()}</span>
                  <span>Status: {todo.completed ? "Completed" : "Active"}</span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary)]/90 transition-colors duration-200"
                    style={{
                      borderRadius: "var(--border-radius-lg)",
                      fontFamily: "var(--font-family)",
                      fontSize: "var(--font-size-sm)",
                      fontWeight: "var(--font-weight-medium)",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 border border-[var(--color-error)] text-[var(--color-error)] rounded-lg hover:bg-[var(--color-error)] hover:text-white transition-colors duration-200"
                    style={{
                      borderRadius: "var(--border-radius-lg)",
                      borderWidth: "var(--border-width)",
                      borderStyle: "solid",
                      fontFamily: "var(--font-family)",
                      fontSize: "var(--font-size-sm)",
                      fontWeight: "var(--font-weight-medium)",
                    }}
                  >
                    <TrashIcon className="w-4 h-4 inline mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
