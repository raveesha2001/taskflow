import {
  CalendarDays,
  FolderOpen,
  AlertCircle,
} from 'lucide-react';

import { Link } from 'react-router-dom';

import type { Task } from '../../types/task';

import StatusBadge from '../common/StatusBadge';
import PriorityBadge from '../common/PriorityBadge';
import TaskActions from './TaskActions';

import {
  formatDate,
  isTaskOverdue,
} from '../../utils/taskUtils';

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
}

export default function TaskCard({
  task,
  onDelete,
}: TaskCardProps) {
  const overdue = isTaskOverdue(task);

  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className="task-card-category">
          <FolderOpen size={16} aria-hidden="true" />
          {task.category}
        </span>

        <PriorityBadge priority={task.priority} />
      </div>

      <Link
        to={`/tasks/${task.id}`}
        className="task-title-link"
      >
        <h2>{task.title}</h2>
      </Link>

      <p className="task-card-description">
        {task.description}
      </p>

      <div className="task-card-meta">
        <StatusBadge status={task.status} />

        <span
          className={`task-card-date ${
            overdue ? 'task-overdue' : ''
          }`}
        >
          <CalendarDays size={15} aria-hidden="true" />
          {formatDate(task.dueDate)}
        </span>
      </div>

      {overdue && (
        <div className="task-card-overdue">
          <AlertCircle size={15} aria-hidden="true" />
          This task is overdue
        </div>
      )}

      <div className="task-card-footer">
        <span>
          Created {formatDate(task.createdDate)}
        </span>

        <TaskActions
          taskId={task.id}
          taskTitle={task.title}
          onDelete={onDelete}
        />
      </div>
    </article>
  );
}