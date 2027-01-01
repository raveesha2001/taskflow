import { beforeEach, describe, expect, it } from 'vitest';

import { useTaskStore } from '../store/taskStore';
import type { TaskFormData } from '../types/task';

const taskData: TaskFormData = {
  title: 'Test task',
  description: 'Testing the task management store.',
  category: 'Work',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '2099-12-31',
};

describe('Task store CRUD operations', () => {
  // Reset task state before each test
  beforeEach(() => {
    localStorage.clear();

    useTaskStore.setState({
      tasks: [],
      isLoading: false,
      isInitialized: true,
      error: null,
    });
  });

  it('creates a new task', () => {
    useTaskStore.getState().addTask(taskData);

    const tasks = useTaskStore.getState().tasks;

    expect(tasks).toHaveLength(1);
    expect(tasks[0].title).toBe(taskData.title);
    expect(tasks[0].id).toBeDefined();
  });

  it('updates an existing task', () => {
    useTaskStore.getState().addTask(taskData);

    const task = useTaskStore.getState().tasks[0];

    useTaskStore.getState().updateTask(task.id, {
      ...taskData,
      title: 'Updated task',
      status: 'Completed',
    });

    const updatedTask = useTaskStore.getState().tasks[0];

    expect(updatedTask.title).toBe('Updated task');
    expect(updatedTask.status).toBe('Completed');
    expect(updatedTask.id).toBe(task.id);
  });

  it('deletes an existing task', () => {
    useTaskStore.getState().addTask(taskData);

    const task = useTaskStore.getState().tasks[0];

    useTaskStore.getState().deleteTask(task.id);

    expect(useTaskStore.getState().tasks).toHaveLength(0);
  });

  it('persists task information in localStorage', () => {
    useTaskStore.getState().addTask(taskData);

    const storedData = localStorage.getItem(
      'taskflow-task-storage',
    );

    expect(storedData).not.toBeNull();
    expect(storedData).toContain('Test task');
  });
});