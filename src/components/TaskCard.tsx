import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { Check, Trash2, GripVertical } from 'lucide-react';
import type { Task } from '../types/task';

interface Props {
  task: Task;
  onToggleComplete: () => void;
  onDelete: () => void;
}

export const TaskCard = React.memo<Props>(({ task, onToggleComplete, onDelete }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
  });

  return (
    <motion.div
      ref={setNodeRef}
      className={`group relative bg-surface-light dark:bg-surface-dark border border-stone-200 dark:border-stone-700 rounded-lg
        transition-all duration-200
        ${isDragging ? 'opacity-40 scale-105 shadow-soft-lg' : 'opacity-100'}
        ${task.isCompleted ? 'opacity-60' : ''}
        hover:shadow-soft hover:border-stone-300 dark:hover:border-stone-600`}
      initial={{ opacity: 0, y: -8 }}
      animate={{
        opacity: isDragging ? 0.4 : task.isCompleted ? 0.6 : 1,
        y: 0,
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className="flex items-start gap-2.5 p-3">
        {/* Drag Handle */}
        <button
          {...listeners}
          {...attributes}
          className="flex-shrink-0 mt-0.5 text-stone-400 dark:text-stone-600 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
          aria-label="드래그"
        >
          <GripVertical size={16} />
        </button>

        {/* Checkbox */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete();
          }}
          className="flex-shrink-0 mt-0.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-DEFAULT focus:ring-offset-2 rounded"
          aria-label={task.isCompleted ? '완료 취소' : '완료 표시'}
        >
          <motion.div
            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200
              ${task.isCompleted
                ? 'bg-accent-DEFAULT border-accent-DEFAULT dark:bg-accent-light dark:border-accent-light'
                : 'border-stone-300 dark:border-stone-600 hover:border-accent-DEFAULT dark:hover:border-accent-light bg-white dark:bg-surface-dark'
              }`}
            whileTap={{ scale: 0.9 }}
          >
            {task.isCompleted && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              >
                <Check size={14} className="text-white" strokeWidth={3} />
              </motion.div>
            )}
          </motion.div>
        </button>

        {/* Task Content */}
        <p
          className={`flex-1 text-sm leading-relaxed transition-all duration-200
            ${task.isCompleted
              ? 'line-through text-stone-400 dark:text-stone-600'
              : 'text-stone-900 dark:text-stone-50'
            }`}
        >
          {task.content}
        </p>

        {/* Delete Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="flex-shrink-0 text-stone-400 hover:text-red-500 dark:hover:text-red-400
                     transition-colors duration-200 cursor-pointer
                     opacity-0 group-hover:opacity-100
                     focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded
                     p-1 -m-1"
          aria-label="할 일 삭제"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </motion.div>
  );
});

TaskCard.displayName = 'TaskCard';
