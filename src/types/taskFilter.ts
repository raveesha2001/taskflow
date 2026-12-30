import type {
  TaskStatus,
  TaskPriority,
  TaskCategory,
} from './task';

export type StatusFilter =
  | 'All'
  | TaskStatus
  | 'Overdue';

export type PriorityFilter = 'All' | TaskPriority;

export type CategoryFilter = 'All' | TaskCategory;

export type TaskSort =
  | 'newest'
  | 'oldest'
  | 'dueDate'
  | 'priority'
  | 'title';

export type TaskView = 'table' | 'card';

export interface TaskFilterOptions {
  search: string;
  status: StatusFilter;
  priority: PriorityFilter;
  category: CategoryFilter;
  sort: TaskSort;
}