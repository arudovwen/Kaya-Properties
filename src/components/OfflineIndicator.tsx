import { useOnlineStatus } from '../hooks/usePWAInstall';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 left-4 z-50 flex items-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2 text-xs font-semibold shadow-lg"
    >
      <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse" />
      <span>Offline Mode — Showing cached estate data</span>
    </div>
  );
}
