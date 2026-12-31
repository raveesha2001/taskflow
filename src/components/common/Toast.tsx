import { useEffect } from 'react';

import {
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';

import '../../styles/feedback.css';

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
  onClose: () => void;
}

export default function Toast({
  message,
  type = 'success',
  onClose,
}: ToastProps) {
  // Automatically dismiss notification
  useEffect(() => {
    const timer = window.setTimeout(onClose, 5000);

    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  const Icon =
    type === 'success' ? CheckCircle2 : AlertCircle;

  return (
    <div
      className={`app-toast toast-${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <div className="toast-icon">
        <Icon size={23} aria-hidden="true" />
      </div>

      <div className="toast-content">
        <strong>
          {type === 'success' ? 'Success' : 'Error'}
        </strong>

        <p>{message}</p>
      </div>

      <button
        type="button"
        className="feedback-close"
        aria-label="Dismiss notification"
        onClick={onClose}
      >
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
}