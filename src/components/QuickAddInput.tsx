import React, { useState, useRef, useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';
import { Plus } from 'lucide-react';

export const QuickAddInput: React.FC = () => {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const addTask = useTaskStore((state) => state.addTask);

  useEffect(() => {
    // Listen for 'C' key to focus input
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'c' &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      addTask(value.trim());
      setValue('');
      inputRef.current?.focus();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-40"
    >
      <div className={`relative bg-white dark:bg-surface-dark-elevated border-2 rounded-xl shadow-soft-lg
                      transition-all duration-300
                      ${isFocused
                        ? 'border-accent-DEFAULT dark:border-accent-light shadow-soft-xl'
                        : 'border-stone-200 dark:border-stone-700'
                      }`}>
        <div className="flex items-center gap-3 px-4 py-3">
          <Plus size={20} className={`flex-shrink-0 transition-colors ${isFocused ? 'text-accent-DEFAULT' : 'text-stone-400'}`} />
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="할 일 추가 (Enter로 생성, C키로 포커스)"
            className="flex-1 bg-transparent text-stone-800 dark:text-stone-100
                       placeholder-stone-400 dark:placeholder-stone-500
                       text-sm focus:outline-none"
            aria-label="새 할 일 입력"
          />
          {value && (
            <span className="text-xs text-stone-400 dark:text-stone-500 font-medium">
              Enter
            </span>
          )}
        </div>
      </div>
    </form>
  );
};
