import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 30000;
    const interval = 100;
    const steps = duration / interval;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 300);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 via-background to-primary/10">
      <div className="text-center space-y-8 px-4">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground animate-pulse">
            StreetBazar
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Made by TeamkvAraria 2
          </p>
          <p className="text-lg md:text-xl text-muted-foreground">
            Eshan Ali, Saif Ali, Ghanshyam Kumar, Muntaha Mazhar and Ayushi Kumari
          </p>
          <p className="text-base md:text-lg text-muted-foreground/80">
            Under Viksit Bharat Program
          </p>
        </div>

        <div className="w-64 md:w-96 mx-auto space-y-2">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            Loading... {Math.round(progress)}%
          </p>
        </div>
      </div>
    </div>
  );
}
