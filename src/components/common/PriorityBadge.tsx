import type { TaskPriority } from '../../types/task';
import '../../styles/components.css';

interface PriorityBadgeProps {
  priority: TaskPriority;
}

export default function PriorityBadge({
  priority,
}: PriorityBadgeProps) {
  return (
    <span
      className={`priority-badge priority-${priority.toLowerCase()}`}
    >
      <span
        className="priority-dot"
        aria-hidden="true"
      />

      {priority}
    </span>
  );
}