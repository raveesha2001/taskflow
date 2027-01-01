import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

import TaskForm from '../components/tasks/TaskForm';

import type { TaskFormData } from '../types/task';

const validTask: TaskFormData = {
  title: 'Complete testing',
  description: 'Verify all application functionalities.',
  category: 'Education',
  priority: 'High',
  status: 'Pending',
  dueDate: '2099-12-31',
};

describe('TaskForm component', () => {
  it('disables submission when required fields are empty', () => {
    render(
      <MemoryRouter>
        <TaskForm onSubmit={vi.fn()} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('button', {
        name: 'Create Task',
      }),
    ).toBeDisabled();
  });

  it('displays a validation error for a short title', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <TaskForm onSubmit={vi.fn()} />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByLabelText(/task title/i),
      'AB',
    );

    await user.tab();

    expect(
      screen.getByText('Enter at least 3 characters.'),
    ).toBeInTheDocument();
  });

  it('pre-populates the edit form with existing data', () => {
    render(
      <MemoryRouter>
        <TaskForm
          initialValues={validTask}
          isEditing
          onSubmit={vi.fn()}
        />
      </MemoryRouter>,
    );

    expect(
      screen.getByLabelText(/task title/i),
    ).toHaveValue(validTask.title);

    expect(
      screen.getByLabelText(/description/i),
    ).toHaveValue(validTask.description);

    expect(
      screen.getByRole('button', {
        name: 'Save Changes',
      }),
    ).toBeEnabled();
  });

  it('submits valid task information', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <MemoryRouter>
        <TaskForm
          initialValues={validTask}
          onSubmit={handleSubmit}
        />
      </MemoryRouter>,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Create Task',
      }),
    );

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith(validTask);
  });
});