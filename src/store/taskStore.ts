import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Task, TaskFormData } from '../types/task';
import { taskService } from '../services/taskService';

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  isInitialized: boolean;

  fetchTasks: () => Promise<void>;
  addTask: (task: TaskFormData) => void;
  updateTask: (id: number, task: TaskFormData) => void;
  deleteTask: (id: number) => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      isLoading: false,
      error: null,
      isInitialized: false,

      fetchTasks: async () => {
        if (get().isInitialized || get().isLoading) {
          return;
        }

        set({
          isLoading: true,
          error: null,
        });

        try {
          const tasks = await taskService.getTasks();

          set({
            tasks,
            isInitialized: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            error:
              error instanceof Error
                ? error.message
                : 'Unable to load tasks.',
            isLoading: false,
          });
        }
      },

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: Math.max(
            Date.now(),
            ...get().tasks.map((task) => task.id + 1)
          ),
          createdDate: new Date().toISOString().split('T')[0],
        };

        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      updateTask: (id, taskData) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...taskData }
              : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter(
            (task) => task.id !== id
          ),
        }));
      },
    }),
    {
      name: 'taskflow-task-storage',

      partialize: (state) => ({
        tasks: state.tasks,
        isInitialized: state.isInitialized,
      }),
    }
  )
);