interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
      <div className="animate-splash text-center">
        <h1 className="text-6xl font-black tracking-[0.3em] text-white mb-2">
          REVENGE
        </h1>
        <div className="h-0.5 w-32 bg-revenge-red mx-auto mb-4" />
        <p className="text-revenge-gray text-sm tracking-widest uppercase">
          Track Every Rep. Earn Every Pound.
        </p>
      </div>
      <button
        onClick={onComplete}
        className="absolute bottom-12 text-revenge-gray text-sm hover:text-white transition-colors"
      >
        Tap to enter
      </button>
    </div>
  );
}
