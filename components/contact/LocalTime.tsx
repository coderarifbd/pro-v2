"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface LocalTimeProps {
  timezone: string;
  location: string;
}

function formatTime(timezone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    weekday: "short",
  }).format(new Date());
}

export function LocalTime({ timezone, location }: LocalTimeProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(formatTime(timezone));
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, [timezone]);

  return (
    <div className="rounded-[18px] bg-tile px-5 py-4 flex items-center gap-3">
      <Clock className="w-5 h-5 text-green shrink-0" aria-hidden="true" />
      <div className="space-y-0.5">
        <p className="text-[14px] text-muted">My local time ({location})</p>
        <p className="text-[17px] font-semibold text-ink">
          {time || "Asia/Dhaka (GMT+6)"}
        </p>
      </div>
    </div>
  );
}
