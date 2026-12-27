"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const TARGET_DATE = new Date("2026-06-26T15:00:00+07:00").getTime();

function calculateTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(calculateTimeLeft());
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { label: "DAYS", value: timeLeft ? pad(timeLeft.days) : "--" },
    { label: "HOURS", value: timeLeft ? pad(timeLeft.hours) : "--" },
    { label: "MINUTES", value: timeLeft ? pad(timeLeft.minutes) : "--" },
    { label: "SECONDS", value: timeLeft ? pad(timeLeft.seconds) : "--" },
  ];

  return (
    <div className="px-6 py-5 text-center">
      <div className="grid grid-cols-4 gap-2">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col items-center">
            <span className="font-serif text-[32px] leading-none font-normal tracking-tight text-[#8c6a32] italic tabular-nums">
              {item.value}
            </span>
            <span className="mt-1.5 font-sans text-[8.5px] font-medium tracking-[0.22em] text-[#5e4636]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
      {timeLeft?.isPast && (
        <p className="mt-2.5 font-serif text-[13px] italic tracking-wide text-[#8c6a32]">
          Our celebration date has arrived — thank you for sharing the joy!
        </p>
      )}
    </div>
  );
}
