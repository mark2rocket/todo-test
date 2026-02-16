import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') &&
         window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="fixed top-6 right-6 p-2.5 bg-white dark:bg-surface-dark-elevated border border-stone-200 dark:border-stone-700
                 rounded-xl shadow-soft hover:shadow-soft-lg transition-all duration-300 cursor-pointer z-50
                 hover:scale-105 active:scale-95"
      aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
    >
      {isDark ? (
        <Sun size={18} className="text-accent-light" />
      ) : (
        <Moon size={18} className="text-accent-DEFAULT" />
      )}
    </button>
  );
};
