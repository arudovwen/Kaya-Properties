import { useEffect } from 'react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div
      aria-live="polite"
      role="status"
      className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-6 sm:right-auto z-50 flex items-center gap-3 rounded-xl bg-primary-container text-on-primary px-5 py-4 shadow-[0_12px_32px_rgba(1,45,29,0.32)] border border-secondary-fixed-dim/40 max-w-sm"
    >
      <span className="material-symbols-outlined text-secondary-fixed text-[22px] shrink-0">
        check_circle
      </span>
      <p className="text-sm text-on-primary leading-snug flex-1">{message}</p>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onDismiss}
        className="text-on-primary/70 hover:text-secondary-fixed transition-colors shrink-0 p-1"
      >
        <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
    </div>
  );
}
