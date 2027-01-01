import { describe, expect, it } from 'vitest';

import {
  getTaskStatistics,
  isTaskOverdue,
} from '../utils/taskUtils';

import type { Task } from '../types/task';

const sampleTask: Task = {
  id: 1,
  title: 'Sample task',
  description: 'Sample task for automated testing.',
  category: 'Education',
  priority: 'High',
  status: 'Pending',
  createdDate: '2000-01-01',
  dueDate: '2099-12-31',
};

describe('Task statistics', () => {
  it('returns zero statistics for an empty task list', () => {
    expect(getTaskStatistics([])).toEqual({
      total: 0,
      pending: 0,
      inProgress: 0,
      completed: 0,
      overdue: 0,
      completionRate: 0,
    });
  });

  it('calculates task counts and completion rate', () => {
    const tasks: Task[] = [
      { ...sampleTask, id: 1, status: 'Pending' },
      { ...sampleTask, id: 2, status: 'In Progress' },
      { ...sampleTask, id: 3, status: 'Completed' },
      { ...sampleTask, id: 4, status: 'Completed' },
    ];

    const stats = getTaskStatistics(tasks);

    expect(stats.total).toBe(4);
    expect(stats.pending).toBe(1);
    expect(stats.inProgress).toBe(1);
    expect(stats.completed).toBe(2);
    expect(stats.completionRate).toBe(50);
  });

  it('identifies an overdue pending task', () => {
    expect(
      isTaskOverdue({
        ...sampleTask,
        dueDate: '2000-01-02',
      }),
    ).toBe(true);
  });

  it('does not mark completed tasks as overdue', () => {
    expect(
      isTaskOverdue({
        ...sampleTask,
        status: 'Completed',
        dueDate: '2000-01-02',
      }),
    ).toBe(false);
  });

  it('does not mark future tasks as overdue', () => {
    expect(isTaskOverdue(sampleTask)).toBe(false);
  });
});