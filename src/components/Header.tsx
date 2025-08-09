'use client';

import { ThemeSwitcher } from './ThemeSwitcher';

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-background)] backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 
          className="text-2xl font-bold text-[var(--color-text)]"
          style={{
            fontFamily: 'var(--font-family)',
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 'var(--font-weight-bold)',
          }}
        >
          Multi-Theme TODO
        </h1>
        <ThemeSwitcher />
      </div>
    </header>
  );
};
