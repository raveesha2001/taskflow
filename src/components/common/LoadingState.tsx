import { LoaderCircle } from 'lucide-react';
import '../../styles/components.css';

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({
  message = 'Loading tasks...',
}: LoadingStateProps) {
  return (
    <div className="feedback-state" role="status">
      <LoaderCircle
        size={34}
        className="loading-spinner"
        aria-hidden="true"
      />

      <p>{message}</p>
    </div>
  );
}