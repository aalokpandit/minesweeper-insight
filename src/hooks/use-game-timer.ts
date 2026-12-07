import { useEffect, useRef, useState } from "react";
import { elapsedSeconds, type GameStatus } from "@/lib/game-result";

export function useGameTimer(status: GameStatus): number {
  const [seconds, setSeconds] = useState(0);
  const startedAt = useRef<number | null>(null);
  useEffect(() => {
    if (status === "ready") {
      startedAt.current = null;
      setSeconds(0);
      return;
    }
    if (status !== "playing") {
      if (startedAt.current !== null) setSeconds(elapsedSeconds(startedAt.current, Date.now()));
      return;
    }
    startedAt.current = Date.now();
    const tick = () => {
      if (startedAt.current !== null) setSeconds(elapsedSeconds(startedAt.current, Date.now()));
    };
    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, [status]);
  return seconds;
}