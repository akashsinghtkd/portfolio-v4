"use client";

import { useSyncExternalStore } from "react";

interface DeviceInfo {
  isMobile: boolean;
  isTouch: boolean;
  reducedMotion: boolean;
}

// Server and first client render agree on this, then the real values arrive.
const SERVER_SNAPSHOT: DeviceInfo = {
  isMobile: false,
  isTouch: false,
  reducedMotion: false,
};

let snapshot: DeviceInfo = SERVER_SNAPSHOT;

function read(): DeviceInfo {
  return {
    isMobile: window.innerWidth < 768,
    isTouch: "ontouchstart" in window || navigator.maxTouchPoints > 0,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
}

function subscribe(onChange: () => void) {
  const update = () => {
    const next = read();
    if (
      next.isMobile !== snapshot.isMobile ||
      next.isTouch !== snapshot.isTouch ||
      next.reducedMotion !== snapshot.reducedMotion
    ) {
      snapshot = next;
      onChange();
    }
  };

  update();
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener("resize", update);
  motionQuery.addEventListener("change", update);

  return () => {
    window.removeEventListener("resize", update);
    motionQuery.removeEventListener("change", update);
  };
}

/** Viewport, input type and motion preference. Re-reads on resize and on
 *  changes to the user's reduced-motion setting. */
export function useDeviceDetect(): DeviceInfo {
  return useSyncExternalStore(subscribe, () => snapshot, () => SERVER_SNAPSHOT);
}
