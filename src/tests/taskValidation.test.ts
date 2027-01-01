import { describe, expect, it } from 'vitest';

import { validateTask } from '../utils/taskValidation';
import type { TaskFormData } from '../types/task';

const validTask: TaskFormData = {
  title: 'Complete coursework',
  description: 'Complete the remaining coursework activities.',
  category: 'Education',
  priority: 'High',
  status: 'Pending',
  dueDate: '2099-12-31',
};

describe('Task form validation', () => {
  it('accepts valid task information', () => {
    expect(validateTask(validTask)).toEqual({});
  });

  it('rejects an empty task title', () => {
    const errors = validateTask({
      ...validTask,
      title: '',
    });

    expect(errors.title).toBeDefined();
  });

  it('rejects a title shorter than three characters', () => {
    const errors = validateTask({
      ...validTask,
      title: 'AB',
    });

    expect(errors.title).toBeDefined();
  });

  it('rejects a short description', () => {
    const errors = validateTask({
      ...validTask,
      description: 'Short',
    });

    expect(errors.description).toBeDefined();
  });

  it('rejects a missing due date', () => {
    const errors = validateTask({
      ...validTask,
      dueDate: '',
    });

    expect(errors.dueDate).toBeDefined();
  });

  it('rejects a past due date when creating a task', () => {
    const errors = validateTask({
      ...validTask,
      dueDate: '2000-01-01',
    });

    expect(errors.dueDate).toBeDefined();
  });

  it('allows editing an existing overdue task', () => {
    const errors = validateTask(
      {
        ...validTask,
        dueDate: '2000-01-01',
      },
      true,
    );

    expect(errors.dueDate).toBeUndefined();
  });
});