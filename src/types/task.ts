export type TaskPriority = 'Low' | 'Medium' | 'High';

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export type TaskCategory =
  | 'Education'
  | 'Work'
  | 'Personal'
  | 'Health'
  | 'Other';

export interface Task {
  id: number;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  createdDate: string;
  dueDate: string;
}

export type TaskFormData = Omit<Task, 'id' | 'createdDate'>;