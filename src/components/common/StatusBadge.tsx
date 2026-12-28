import type { TaskStatus } from '../../types/task';
import '../../styles/components.css';

interface StatusBadgeProps {
  status: TaskStatus;
}

// Map task status to a CSS class
const statusClasses: Record<TaskStatus, string> = {
  Pending: 'status-pending',
  'In Progress': 'status-progress',
  Completed: 'status-completed',
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  return (
    <span
      className={`status-badge ${statusClasses[status]}`}
    >
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}