import { useEffect, useState } from 'react';

const now = () => new Date().toTimeString().slice(0, 5);

export function useClock() {
  const [time, setTime] = useState(now);
  useEffect(() => {
    const timer = setInterval(() => setTime(now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}
