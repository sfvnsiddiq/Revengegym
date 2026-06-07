import { useEffect } from 'react';

interface PRCelebrationProps {
  records: string[];
  onDismiss: () => void;
}

export function PRCelebration({ records, onDismiss }: PRCelebrationProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  if (records.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onDismiss} />
      <div className="relative glass-red rounded-3xl p-8 text-center animate-slide-up max-w-sm w-full animate-pulse-red">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-black text-white mb-2">New Personal Record!</h2>
        <div className="space-y-2 mt-4">
          {records.map((record, i) => (
            <p key={i} className="text-revenge-red-light font-semibold text-lg">
              {record}
            </p>
          ))}
        </div>
        <button
          onClick={onDismiss}
          className="mt-6 text-sm text-revenge-gray hover:text-white transition-colors"
        >
          Tap to dismiss
        </button>
      </div>
    </div>
  );
}
