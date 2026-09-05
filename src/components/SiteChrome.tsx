"use client";

import { useState, useCallback, lazy, Suspense } from "react";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import FilmGrain from "@/components/FilmGrain";
import AmbientTheme from "@/components/AmbientTheme";
import AudioToggle from "@/components/AudioToggle";
import { useDeviceDetect } from "@/hooks/useDeviceDetect";

// three.js is ~150kb gzipped — never part of the initial bundle.
const ParticleCanvas = lazy(() => import("@/components/ParticleCanvas"));

/**
 * Decorative, non-essential layer: preloader, cursor, grain, particles, audio.
 *
 * Deliberately separate from the page content so that the content is a Server
 * Component and ships in the initial HTML. Nothing here gates the content —
 * the preloader is an overlay, not a switch.
 */
export default function SiteChrome() {
  const [introDone, setIntroDone] = useState(false);
  const { isMobile, isTouch, reducedMotion } = useDeviceDetect();

  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  // Heavy 3D is skipped entirely on mobile and for reduced-motion users.
  const allowHeavyMotion = !isMobile && !reducedMotion;

  return (
    <>
      <AmbientTheme />
      {!isTouch && !reducedMotion && <CustomCursor />}
      {!reducedMotion && !introDone && (
        <Preloader onComplete={handleIntroComplete} />
      )}
      <ScrollProgress />
      <FilmGrain />
      {introDone && allowHeavyMotion && (
        <>
          <AudioToggle />
          <Suspense fallback={null}>
            <ParticleCanvas />
          </Suspense>
        </>
      )}
    </>
  );
}
