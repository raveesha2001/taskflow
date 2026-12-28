import type { Task } from '../types/task';

// Get today's date in local time
export function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

// Check whether an unfinished task is overdue
export function isTaskOverdue(task: Task): boolean {
  return (
    task.status !== 'Completed' &&
    task.dueDate < getTodayDate()
  );
}

// Format a date for display
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    'en-GB',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    },
  );
}

// Calculate dashboard statistics
export function getTaskStatistics(tasks: Task[]) {
  const total = tasks.length;

  const pending = tasks.filter(
    (task) => task.status === 'Pending',
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === 'In Progress',
  ).length;

  const completed = tasks.filter(
    (task) => task.status === 'Completed',
  ).length;

  const overdue = tasks.filter(isTaskOverdue).length;

  const completionRate =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return {
    total,
    pending,
    inProgress,
    completed,
    overdue,
    completionRate,
  };
}