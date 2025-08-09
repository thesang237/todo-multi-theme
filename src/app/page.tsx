"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { TodoList } from "@/components/TodoList";
import { FloatingAddButton } from "@/components/FloatingAddButton";
import { AddTodoModal } from "@/components/AddTodoModal";
import { TodoDetailSheet } from "@/components/TodoDetailSheet";
import { Todo } from "@/lib/types";
import { useTodos } from "@/hooks/useTodos";

export default function Home() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [isDetailSheetOpen, setIsDetailSheetOpen] = useState(false);
  const { addTodo, updateTodo, deleteTodo } = useTodos();

  const handleAddTodo = (formData: { text: string }) => {
    addTodo(formData);
  };

  const handleTodoClick = (todo: Todo) => {
    setSelectedTodo(todo);
    setIsDetailSheetOpen(true);
  };

  const handleCloseDetailSheet = () => {
    setIsDetailSheetOpen(false);
    setSelectedTodo(null);
  };

  const handleUpdateTodo = (id: string, text: string) => {
    updateTodo(id, text);
  };

  const handleDeleteTodo = (id: string) => {
    deleteTodo(id);
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <TodoList onTodoClick={handleTodoClick} onAddClick={() => setIsAddModalOpen(true)} />
      </main>

      <FloatingAddButton onClick={() => setIsAddModalOpen(true)} />

      <AddTodoModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={handleAddTodo} />

      <TodoDetailSheet todo={selectedTodo} isOpen={isDetailSheetOpen} onClose={handleCloseDetailSheet} onUpdate={handleUpdateTodo} onDelete={handleDeleteTodo} />
    </div>
  );
}
