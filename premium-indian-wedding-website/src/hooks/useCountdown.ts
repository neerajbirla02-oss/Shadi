import { useEffect, useState } from "react";

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function compute(targetMs: number): CountdownState {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
    done: diff === 0,
  };
}

/** Live countdown to an ISO date string, updating every second. */
export function useCountdown(target: string): CountdownState {
  const targetMs = new Date(target).getTime();
  const [state, setState] = useState(() => compute(targetMs));

  useEffect(() => {
    setState(compute(targetMs));
    const id = window.setInterval(() => setState(compute(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return state;
}
