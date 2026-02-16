import React from 'react';
import { Plus } from 'lucide-react';

export const FAB: React.FC = () => {
  const handleClick = () => {
    const input = document.querySelector('input');
    input?.focus();
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-24 right-6 w-14 h-14 min-h-[44px] min-w-[44px]
                 bg-accent-DEFAULT hover:bg-accent-dark
                 dark:bg-accent-light dark:hover:bg-accent-DEFAULT
                 rounded-full shadow-soft-lg hover:shadow-soft-xl
                 flex items-center justify-center
                 transition-all duration-300 cursor-pointer
                 hover:scale-110 active:scale-95
                 focus:outline-none focus:ring-2 focus:ring-accent-DEFAULT focus:ring-offset-4"
      aria-label="할 일 추가하기"
    >
      <Plus size={24} className="text-white" strokeWidth={2.5} />
    </button>
  );
};
