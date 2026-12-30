import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TaskActionsProps {
  taskId: number;
  taskTitle: string;
  onDelete: (id: number) => void;
}

export default function TaskActions({
  taskId,
  taskTitle,
  onDelete,
}: TaskActionsProps) {
  return (
    <div className="task-actions">
      <Link
        to={`/tasks/${taskId}`}
        className="task-action-button action-view"
        aria-label={`View ${taskTitle}`}
        title="View task"
      >
        <Eye size={17} aria-hidden="true" />
      </Link>

      <Link
        to={`/tasks/${taskId}/edit`}
        className="task-action-button action-edit"
        aria-label={`Edit ${taskTitle}`}
        title="Edit task"
      >
        <Pencil size={16} aria-hidden="true" />
      </Link>

      <button
        type="button"
        className="task-action-button action-delete"
        aria-label={`Delete ${taskTitle}`}
        title="Delete task"
        onClick={() => onDelete(taskId)}
      >
        <Trash2 size={17} aria-hidden="true" />
      </button>
    </div>
  );
}