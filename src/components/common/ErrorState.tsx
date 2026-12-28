import { AlertCircle, RefreshCw } from 'lucide-react';
import '../../styles/components.css';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function ErrorState({
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="feedback-state">
      <AlertCircle
        size={36}
        className="feedback-error-icon"
        aria-hidden="true"
      />

      <h2>Something went wrong</h2>

      <p role="alert">{message}</p>

      <button
        type="button"
        className="btn-primary"
        onClick={onRetry}
      >
        <RefreshCw size={17} aria-hidden="true" />
        Try again
      </button>
    </div>
  );
}