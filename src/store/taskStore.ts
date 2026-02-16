import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Task, Quadrant } from '../types/task';
import { generateSampleTasks } from '../utils/sampleData';

// UUID generation with fallback
const generateId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2);

interface TaskStore {
  tasks: Task[];
  addTask: (content: string, quadrant?: Quadrant) => void;
  moveTask: (taskId: string, newQuadrant: Quadrant) => void;
  toggleComplete: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],

      addTask: (content: string, quadrant: Quadrant = 'do_first') => {
        const newTask: Task = {
          id: generateId(),
          content,
          quadrant,
          isCompleted: false,
          createdAt: Date.now(),
          order: Date.now(),
        };

        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      moveTask: (taskId: string, newQuadrant: Quadrant) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, quadrant: newQuadrant } : task
          ),
        }));
      },

      toggleComplete: (taskId: string) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
          ),
        }));
      },

      deleteTask: (taskId: string) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId),
        }));
      },
    }),
    {
      name: 'eisenflow-storage',
    }
  )
);
