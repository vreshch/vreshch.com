'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { cn } from '@/lib/cn';

const subscribeNoop = () => () => {};

export function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem('theme');
    return stored === 'dark' || !stored;
  });
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggle}
      className="cursor-pointer rounded-full p-2 text-muted transition-colors duration-200 hover:text-heading dark:text-dark-text-secondary dark:hover:text-dark-text"
      aria-label="Toggle theme"
    >
      <div className="relative h-5 w-5 overflow-hidden">
        <svg
          className={cn(
            'absolute inset-0 h-5 w-5 transition-all duration-300',
            mounted && dark
              ? 'translate-y-0 rotate-0 opacity-100'
              : '-translate-y-full rotate-90 opacity-0'
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
        <svg
          className={cn(
            'absolute inset-0 h-5 w-5 transition-all duration-300',
            mounted && !dark
              ? 'translate-y-0 rotate-0 opacity-100'
              : 'translate-y-full -rotate-90 opacity-0'
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      </div>
    </button>
  );
}
