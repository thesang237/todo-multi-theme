"use client";

import { PlusIcon } from "@heroicons/react/24/outline";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

interface FloatingAddButtonProps {
  onClick: () => void;
}

export const FloatingAddButton = ({ onClick }: FloatingAddButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (buttonRef.current) {
      gsap.fromTo(buttonRef.current, { opacity: 0, scale: 0, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" });
    }
  }, []);

  const handleClick = () => {
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        onComplete: onClick,
      });
    }
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      aria-label="Add todo"
      title="Add todo"
      className="fixed bottom-6 right-6 w-14 h-14 bg-[var(--color-primary)] text-white rounded-full shadow-[var(--shadow-lg)] hover:shadow-[var(--shadow-xl)] hover:scale-110 active:scale-95 transition-all duration-200 flex items-center justify-center z-50 border-2 border-[var(--color-background)]"
      style={{
        borderRadius: "var(--border-radius-full)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      <PlusIcon className="w-6 h-6" />
    </button>
  );
};
