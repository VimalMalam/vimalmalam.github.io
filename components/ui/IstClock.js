"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

function formatIstTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function IstClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setTime(formatIstTime());
    });
    const timer = window.setInterval(() => {
      setTime(formatIstTime());
    }, 30000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
      <Clock className="h-3.5 w-3.5 text-[var(--amber)]" aria-hidden="true" />
      <span>
        Ahmedabad, India · {time ? `${time} IST` : "IST (UTC+5:30)"}
      </span>
    </span>
  );
}
