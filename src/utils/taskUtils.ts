import type { Task } from '../types/task';
import type { TaskFilterOptions } from '../types/taskFilter';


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

// Search, filter and sort tasks without changing the store
export function filterAndSortTasks(
  tasks: Task[],
  filters: TaskFilterOptions,
): Task[] {
  const searchTerm = filters.search.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm) ||
      task.description.toLowerCase().includes(searchTerm) ||
      task.category.toLowerCase().includes(searchTerm);

    const matchesStatus =
      filters.status === 'All' ||
      (filters.status === 'Overdue'
        ? isTaskOverdue(task)
        : task.status === filters.status);

    const matchesPriority =
      filters.priority === 'All' ||
      task.priority === filters.priority;

    const matchesCategory =
      filters.category === 'All' ||
      task.category === filters.category;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesCategory
    );
  });

  // Priority ranking for sorting
  const priorityOrder = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  return filteredTasks.sort((a, b) => {
    switch (filters.sort) {
      case 'oldest':
        return (
          a.createdDate.localeCompare(b.createdDate) ||
          a.id - b.id
        );

      case 'dueDate':
        return a.dueDate.localeCompare(b.dueDate);

      case 'priority':
        return (
          priorityOrder[b.priority] -
          priorityOrder[a.priority]
        );

      case 'title':
        return a.title.localeCompare(b.title);

      case 'newest':
      default:
        return (
          b.createdDate.localeCompare(a.createdDate) ||
          b.id - a.id
        );
    }
  });
}