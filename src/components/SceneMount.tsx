"use client";

import { lazy, Suspense, useEffect, useState } from "react";

// three.js stays out of the initial bundle; the page is complete without it.
const Scene = lazy(() => import("@/components/Scene"));

export default function SceneMount() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), 0);
    return () => window.clearTimeout(id);
  }, []);
  return on ? (
    <Suspense fallback={null}>
      <Scene />
    </Suspense>
  ) : null;
}
