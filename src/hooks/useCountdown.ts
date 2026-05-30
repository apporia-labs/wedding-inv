"use client";

import { useEffect, useState } from "react";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

function getTargetDate(date: string, time?: string) {
  return new Date(`${date}T${time ?? "00:00"}:00`);
}

function calculateCountdown(date: string, time?: string): CountdownParts {
  const target = getTargetDate(date, time).getTime();
  const distance = target - Date.now();

  if (Number.isNaN(target) || distance <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60),
    isExpired: false,
  };
}

export function useCountdown(date: string, time?: string) {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    calculateCountdown(date, time)
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCountdown(calculateCountdown(date, time));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [date, time]);

  return countdown;
}
