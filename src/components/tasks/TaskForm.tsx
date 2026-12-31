import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Save } from 'lucide-react';

import type { TaskFormData } from '../../types/task';
import { validateTask } from '../../utils/taskValidation';
import { getTodayDate } from '../../utils/taskUtils';

import '../../styles/task-form.css';

interface TaskFormProps {
  initialValues?: TaskFormData;
  isEditing?: boolean;
  onSubmit: (data: TaskFormData) => void;
}

const defaultValues: TaskFormData = {
  title: '',
  description: '',
  category: 'Education',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '',
};

export default function TaskForm({
  initialValues,
  isEditing = false,
  onSubmit,
}: TaskFormProps) {
  const [values, setValues] = useState<TaskFormData>(
    initialValues ?? defaultValues,
  );

  const [touched, setTouched] = useState<
    Partial<Record<keyof TaskFormData, boolean>>
  >({});

  const [submitError, setSubmitError] = useState('');

  const errors = validateTask(values, isEditing);
  const isValid = Object.keys(errors).length === 0;

  // Update controlled form fields
  function updateField<K extends keyof TaskFormData>(
    field: K,
    value: TaskFormData[K],
  ) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSubmitError('');
  }

  function touchField(field: keyof TaskFormData) {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));
  }

  function showError(field: keyof TaskFormData) {
    return touched[field] ? errors[field] : undefined;
  }

  // Validate and submit task data
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid) return;

    try {
      onSubmit({
        ...values,
        title: values.title.trim(),
        description: values.description.trim(),
      });
    } catch {
      setSubmitError('Unable to save the task. Please try again.');
    }
  }

  return (
    <form
      className="task-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="task-form-intro">
        <h2>Task information</h2>
        <p>All fields are required.</p>
      </div>

      {/* Task title */}
      <div className="task-form-field">
        <label htmlFor="task-title">Task title *</label>

        <input
          id="task-title"
          type="text"
          placeholder="Enter task title"
          value={values.title}
          maxLength={100}
          required
          aria-invalid={Boolean(showError('title'))}
          aria-describedby="title-error"
          onChange={(event) =>
            updateField('title', event.target.value)
          }
          onBlur={() => touchField('title')}
        />

        <span id="title-error" className="form-field-error">
          {showError('title')}
        </span>
      </div>

      {/* Task description */}
      <div className="task-form-field">
        <label htmlFor="task-description">Description *</label>

        <textarea
          id="task-description"
          placeholder="Describe your task..."
          rows={5}
          maxLength={500}
          value={values.description}
          required
          aria-invalid={Boolean(showError('description'))}
          aria-describedby="description-error"
          onChange={(event) =>
            updateField('description', event.target.value)
          }
          onBlur={() => touchField('description')}
        />

        <div className="task-form-field-footer">
          <span
            id="description-error"
            className="form-field-error"
          >
            {showError('description')}
          </span>

          <span className="character-count">
            {values.description.length}/500
          </span>
        </div>
      </div>

      {/* Category, priority, status and date */}
      <div className="task-form-grid">
        <div className="task-form-field">
          <label htmlFor="task-category">Category *</label>

          <select
            id="task-category"
            value={values.category}
            required
            onChange={(event) =>
              updateField(
                'category',
                event.target.value as TaskFormData['category'],
              )
            }
          >
            <option>Education</option>
            <option>Work</option>
            <option>Personal</option>
            <option>Health</option>
            <option>Other</option>
          </select>
        </div>

        <div className="task-form-field">
          <label htmlFor="task-priority">Priority *</label>

          <select
            id="task-priority"
            value={values.priority}
            required
            onChange={(event) =>
              updateField(
                'priority',
                event.target.value as TaskFormData['priority'],
              )
            }
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div className="task-form-field">
          <label htmlFor="task-status">Status *</label>

          <select
            id="task-status"
            value={values.status}
            required
            onChange={(event) =>
              updateField(
                'status',
                event.target.value as TaskFormData['status'],
              )
            }
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        <div className="task-form-field">
          <label htmlFor="task-due-date">Due date *</label>

          <input
            id="task-due-date"
            type="date"
            value={values.dueDate}
            min={isEditing ? undefined : getTodayDate()}
            required
            aria-invalid={Boolean(showError('dueDate'))}
            aria-describedby="due-date-error"
            onChange={(event) =>
              updateField('dueDate', event.target.value)
            }
            onBlur={() => touchField('dueDate')}
          />

          <span
            id="due-date-error"
            className="form-field-error"
          >
            {showError('dueDate')}
          </span>
        </div>
      </div>

      {submitError && (
        <p className="form-field-error" role="alert">
          {submitError}
        </p>
      )}

      <div className="task-form-actions">
        <Link to="/tasks" className="btn-secondary">
          Cancel
        </Link>

        <button
          type="submit"
          className="btn-primary"
          disabled={!isValid}
        >
          <Save size={18} aria-hidden="true" />
          {isEditing ? 'Save Changes' : 'Create Task'}
        </button>
      </div>
    </form>
  );
}