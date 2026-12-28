import { Inbox, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../../styles/components.css';

interface EmptyStateProps {
  title?: string;
  message?: string;
  showAction?: boolean;
}

export default function EmptyState({
  title = 'No tasks found',
  message = 'Create your first task to get started.',
  showAction = true,
}: EmptyStateProps) {
  return (
    <div className="feedback-state">
      <Inbox size={42} aria-hidden="true" />

      <h2>{title}</h2>

      <p>{message}</p>

      {showAction && (
        <Link to="/tasks/new" className="btn-primary">
          <Plus size={18} aria-hidden="true" />
          Create Task
        </Link>
      )}
    </div>
  );
}