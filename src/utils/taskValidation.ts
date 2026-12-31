import type { TaskFormData } from '../types/task';
import { getTodayDate } from './taskUtils';

export type TaskFormErrors = Partial<
  Record<keyof TaskFormData, string>
>;

// Validate task form fields
export function validateTask(
  data: TaskFormData,
  isEditing = false,
): TaskFormErrors {
  const errors: TaskFormErrors = {};

  if (data.title.trim().length < 3) {
    errors.title = 'Enter at least 3 characters.';
  } else if (data.title.trim().length > 100) {
    errors.title = 'Title cannot exceed 100 characters.';
  }

  if (data.description.trim().length < 10) {
    errors.description = 'Enter at least 10 characters.';
  } else if (data.description.trim().length > 500) {
    errors.description = 'Description cannot exceed 500 characters.';
  }

  if (!['Education', 'Work', 'Personal', 'Health', 'Other'].includes(data.category)) {
    errors.category = 'Select a valid category.';
  }

  if (!['Low', 'Medium', 'High'].includes(data.priority)) {
    errors.priority = 'Select a valid priority.';
  }

  if (!['Pending', 'In Progress', 'Completed'].includes(data.status)) {
    errors.status = 'Select a valid status.';
  }

  if (!data.dueDate) {
    errors.dueDate = 'Select a due date.';
  } else if (!isEditing && data.dueDate < getTodayDate()) {
    errors.dueDate = 'Due date cannot be in the past.';
  }

  return errors;
}