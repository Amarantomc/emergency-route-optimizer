import { useEffect, useMemo, useState } from 'react';

export function useRouteAnimation(route: string[], enabled: boolean) {
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const [speed, setSpeed] = useState(1);
  const currentRoute = useMemo(() => route, [route]);
  useEffect(() => { setStep(0); setPlaying(false); }, [currentRoute, enabled]);
  useEffect(() => {
    if (!playing || !enabled || currentRoute.length < 2) return undefined;
    const timer = window.setInterval(() => setStep((current) => {
      if (current >= currentRoute.length - 1) { setPlaying(false); return current; }
      return current + 1;
    }), 900 / speed);
    return () => window.clearInterval(timer);
  }, [playing, enabled, currentRoute, speed]);
  return { playing, setPlaying, step, setStep, speed, setSpeed };
}
