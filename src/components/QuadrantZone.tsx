import { useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { Quadrant } from '../types/task';
import { TaskCard } from './TaskCard';
import { useTaskStore } from '../store/taskStore';

interface Props {
  quadrant: Quadrant;
  title: string;
}

const QUADRANT_STYLES = {
  do_first: {
    border: 'border-l-4 border-quadrant-urgent-DEFAULT',
    bg: 'bg-red-50 dark:bg-surface-dark-elevated',
    headerBg: 'bg-red-100 dark:bg-red-900/40',
    titleColor: 'text-quadrant-urgent-DEFAULT',
    hoverBorder: 'hover:border-quadrant-urgent-light',
  },
  schedule: {
    border: 'border-l-4 border-quadrant-important-DEFAULT',
    bg: 'bg-blue-50 dark:bg-surface-dark-elevated',
    headerBg: 'bg-blue-100 dark:bg-blue-900/40',
    titleColor: 'text-quadrant-important-DEFAULT',
    hoverBorder: 'hover:border-quadrant-important-light',
  },
  delegate: {
    border: 'border-l-4 border-quadrant-delegate-DEFAULT',
    bg: 'bg-amber-50 dark:bg-surface-dark-elevated',
    headerBg: 'bg-amber-100 dark:bg-amber-900/40',
    titleColor: 'text-quadrant-delegate-DEFAULT',
    hoverBorder: 'hover:border-quadrant-delegate-light',
  },
  dont_do: {
    border: 'border-l-4 border-quadrant-eliminate-DEFAULT',
    bg: 'bg-stone-100 dark:bg-surface-dark-elevated',
    headerBg: 'bg-stone-200 dark:bg-stone-700/60',
    titleColor: 'text-quadrant-eliminate-DEFAULT',
    hoverBorder: 'hover:border-quadrant-eliminate-light',
  },
} as const;

export const QuadrantZone: React.FC<Props> = ({ quadrant, title }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: quadrant,
  });

  const allTasks = useTaskStore((state) => state.tasks);
  const tasks = useMemo(
    () =>
      allTasks
        .filter((task) => task.quadrant === quadrant)
        .sort((a, b) => b.createdAt - a.createdAt),
    [allTasks, quadrant]
  );

  const toggleComplete = useTaskStore((state) => state.toggleComplete);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const styles = QUADRANT_STYLES[quadrant];

  return (
    <div
      ref={setNodeRef}
      className={`rounded-xl overflow-hidden shadow-soft transition-all duration-300
        ${styles.border} ${styles.bg}
        ${isOver ? 'shadow-soft-xl scale-[1.02] ring-2 ring-offset-2 ring-current' : ''}
        ${styles.hoverBorder}`}
    >
      <div className={`px-4 py-3 ${styles.headerBg} transition-colors duration-300`}>
        <h2 className={`text-base font-semibold flex items-center justify-between ${styles.titleColor}`}>
          <span>{title}</span>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/60 dark:bg-black/20 text-stone-600 dark:text-stone-300">
            {tasks.length}
          </span>
        </h2>
      </div>

      <div className="p-4 space-y-2.5 min-h-[240px]">
        {tasks.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-stone-400 dark:text-stone-600 text-sm">
            할 일을 드래그하여 추가하세요
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={() => toggleComplete(task.id)}
              onDelete={() => deleteTask(task.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};
