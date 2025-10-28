"use client";

import { useEffect, useState } from "react";

interface StopwatchProps {
  storageKey?: string;
  className?: string;
}

export default function Stopwatch({ storageKey = "artikel-stopwatch-start", className = "" }: StopwatchProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    let startTime = localStorage.getItem(storageKey);

    if (!startTime) {
      const now = Date.now();
      localStorage.setItem(storageKey, now.toString());
      startTime = now.toString();
    }

    const updateElapsed = () => {
      const now = Date.now();
      const diff = Math.floor((now - parseInt(startTime!)) / 1000);
      setElapsedSeconds(diff);
    };

    updateElapsed(); // initial call
    const intervalId = setInterval(updateElapsed, 1000);

    return () => clearInterval(intervalId);
  }, [storageKey]);

  const format = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className={`inline-flex items-center text-xs text-gray-500 dark:text-gray-400 ${className}`}>
      <span className="mr-1">🕒</span>
      <span>{format(elapsedSeconds)}</span>
    </div>
  );
}
