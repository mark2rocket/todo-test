import { useState, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { QuadrantZone } from './components/QuadrantZone';
import { QuickAddInput } from './components/QuickAddInput';
import { FAB } from './components/FAB';
import { TaskCard } from './components/TaskCard';
import { ThemeToggle } from './components/ThemeToggle';
import { useTaskStore } from './store/taskStore';
import { generateSampleTasks } from './utils/sampleData';

function App() {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 5 },
    }),
    useSensor(KeyboardSensor)
  );

  const [activeId, setActiveId] = useState<string | null>(null);
  const tasks = useTaskStore((state) => state.tasks);
  const moveTask = useTaskStore((state) => state.moveTask);
  const toggleComplete = useTaskStore((state) => state.toggleComplete);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const addTask = useTaskStore((state) => state.addTask);

  // Initialize with sample tasks on first load
  useEffect(() => {
    if (tasks.length === 0) {
      const sampleTasks = generateSampleTasks();
      sampleTasks.forEach((task) => {
        addTask(task.content, task.quadrant);
      });
    }
  }, []);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const taskId = active.id as string;
      const newQuadrant = over.id as 'do_first' | 'schedule' | 'delegate' | 'dont_do';
      moveTask(taskId, newQuadrant);
    }

    setActiveId(null);
  };

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null;

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="min-h-screen p-6 md:p-8 transition-colors duration-300">
        <ThemeToggle />

        <header className="text-center mb-10 pt-6">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-stone-800 via-stone-700 to-stone-600 dark:from-stone-100 dark:via-stone-200 dark:to-stone-300 bg-clip-text text-transparent mb-2">
            EisenFlow
          </h1>
          <p className="text-stone-500 dark:text-stone-400 text-sm md:text-base font-medium">
            아이젠하워 매트릭스 투두 앱
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-7xl mx-auto mb-28">
          <QuadrantZone
            quadrant="do_first"
            title="🔥 긴급 & 중요"
          />
          <QuadrantZone
            quadrant="schedule"
            title="📅 중요 (긴급하지 않음)"
          />
          <QuadrantZone
            quadrant="delegate"
            title="👥 긴급 (중요하지 않음)"
          />
          <QuadrantZone
            quadrant="dont_do"
            title="🚫 안 중요 & 안 긴급"
          />
        </div>

        <QuickAddInput />
        <FAB />

        <DragOverlay>
          {activeTask ? (
            <div className="rotate-3">
              <TaskCard
                task={activeTask}
                onToggleComplete={() => toggleComplete(activeTask.id)}
                onDelete={() => deleteTask(activeTask.id)}
              />
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}

export default App;
