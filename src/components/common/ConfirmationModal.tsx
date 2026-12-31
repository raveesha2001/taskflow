import { useEffect, useRef } from 'react';
import { Trash2, X } from 'lucide-react';

import '../../styles/feedback.css';

interface ConfirmationModalProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmationModal({
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open native modal and restore focus on close
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus =
      document.activeElement as HTMLElement | null;

    dialog?.showModal();

    return () => {
      dialog?.close();

      if (previousFocus?.isConnected) {
        previousFocus.focus();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="confirmation-modal"
      aria-labelledby="confirmation-title"
      aria-describedby="confirmation-message"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onCancel();
        }
      }}
    >
      <div className="confirmation-content">
        <div className="confirmation-header">
          <div className="confirmation-icon">
            <Trash2 size={25} aria-hidden="true" />
          </div>

          <button
            type="button"
            className="feedback-close"
            aria-label="Close confirmation"
            onClick={onCancel}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <h2 id="confirmation-title">{title}</h2>

        <p id="confirmation-message">
          {message}
        </p>

        <p className="confirmation-warning">
          This action cannot be undone.
        </p>

        <div className="confirmation-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            autoFocus
          >
            Cancel
          </button>

          <button
            type="button"
            className="btn-danger"
            onClick={onConfirm}
          >
            <Trash2 size={17} aria-hidden="true" />
            Delete Task
          </button>
        </div>
      </div>
    </dialog>
  );
}