import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  Pencil,
  CalendarDays,
  FolderOpen,
  AlertCircle,
} from 'lucide-react';

import { useTaskStore } from '../store/taskStore';

import StatusBadge from '../components/common/StatusBadge';
import PriorityBadge from '../components/common/PriorityBadge';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';

import {
  formatDate,
  isTaskOverdue,
} from '../utils/taskUtils';

import '../styles/task-form.css';

export default function TaskDetailsPage() {
  const { id } = useParams();

  const {
    tasks,
    fetchTasks,
    isInitialized,
    isLoading,
    error,
  } = useTaskStore();

  const task = tasks.find(
    (item) => item.id === Number(id),
  );

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  return (
    <section className="task-editor-page">
      <Link to="/tasks" className="task-back-link">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to My Tasks
      </Link>

      <div className="task-editor-heading">
        <h1>Task Details</h1>
        <p>View the complete information about your task.</p>
      </div>

      {error ? (
        <ErrorState
          message={error}
          onRetry={() => void fetchTasks()}
        />
      ) : isLoading || !isInitialized ? (
        <LoadingState />
      ) : !task ? (
        <EmptyState
          title="Task not found"
          message="This task does not exist or has been deleted."
          showAction={false}
        />
      ) : (
        <article className="task-details-panel">
          <div className="task-details-header">
            <div>
              <span className="task-details-category">
                <FolderOpen size={16} aria-hidden="true" />
                {task.category}
              </span>

              <h2>{task.title}</h2>
            </div>

            <Link
              to={`/tasks/${task.id}/edit`}
              className="btn-primary"
            >
              <Pencil size={17} aria-hidden="true" />
              Edit Task
            </Link>
          </div>

          <div className="task-details-badges">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>

          {isTaskOverdue(task) && (
            <div className="task-details-overdue">
              <AlertCircle size={18} aria-hidden="true" />
              This task is overdue.
            </div>
          )}

          <div className="task-details-description">
            <h3>Description</h3>
            <p>{task.description}</p>
          </div>

          <dl className="task-details-grid">
            <div>
              <dt>Created date</dt>
              <dd>
                <CalendarDays size={17} aria-hidden="true" />
                {formatDate(task.createdDate)}
              </dd>
            </div>

            <div>
              <dt>Due date</dt>
              <dd>
                <CalendarDays size={17} aria-hidden="true" />
                {formatDate(task.dueDate)}
              </dd>
            </div>
          </dl>
        </article>
      )}
    </section>
  );
}