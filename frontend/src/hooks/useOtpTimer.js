import { useEffect, useState, useRef, useCallback } from 'react';

export default function useOtpTimer(initialSeconds = 45) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [active, setActive] = useState(true);
  const timerRef = useRef(null);

  const start = useCallback(() => {
    setSeconds(initialSeconds);
    setActive(true);
  }, [initialSeconds]);

  useEffect(() => {
    if (!active) return;
    if (seconds <= 0) {
      setActive(false);
      return;
    }
    timerRef.current = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timerRef.current);
  }, [seconds, active]);

  const reset = useCallback(() => {
    clearTimeout(timerRef.current);
    setSeconds(initialSeconds);
    setActive(true);
  }, [initialSeconds]);

  return {
    seconds,
    active,
    start,
    reset,
    formatted: () => {
      const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
      const ss = String(seconds % 60).padStart(2, '0');
      return `${mm}:${ss}`;
    },
  };
}
