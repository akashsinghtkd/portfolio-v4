"use client";

import { useSyncExternalStore } from "react";

type TimePhase = "dawn" | "day" | "sunset" | "night";

interface TimeOfDay {
  phase: TimePhase;
  hour: number;
  warmth: number; // 0 = cool, 1 = warm
}

const NIGHT: TimeOfDay = { phase: "night", hour: 0, warmth: 0.1 };

function getPhase(): TimeOfDay {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 8) return { phase: "dawn", hour, warmth: 0.6 };
  if (hour >= 8 && hour < 17) return { phase: "day", hour, warmth: 0.3 };
  if (hour >= 17 && hour < 20) return { phase: "sunset", hour, warmth: 0.9 };
  return { phase: "night", hour, warmth: 0.1 };
}

// Cached so getSnapshot returns a stable reference between ticks.
let snapshot: TimeOfDay = NIGHT;

function subscribe(onChange: () => void) {
  snapshot = getPhase();
  onChange();
  const id = setInterval(() => {
    const next = getPhase();
    if (next.phase !== snapshot.phase || next.hour !== snapshot.hour) {
      snapshot = next;
      onChange();
    }
  }, 60_000);
  return () => clearInterval(id);
}

/** Current time-of-day phase. Renders as "night" on the server, then corrects. */
export function useTimeOfDay(): TimeOfDay {
  return useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => NIGHT
  );
}
