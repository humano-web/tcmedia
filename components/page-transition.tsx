"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const TRANSITION_EVENT = "tcmedia:navigation-start";
const COVER_DURATION = 260;
const REVEAL_DURATION = 280;

export function startPageTransition() {
  window.dispatchEvent(new Event(TRANSITION_EVENT));
}

export default function PageTransition({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "covering" | "revealing">("idle");
  const navigationPending = useRef(false);
  const startedAt = useRef(0);
  const resetTimer = useRef<number | undefined>(undefined);
  const fallbackTimer = useRef<number | undefined>(undefined);

  const reveal = useCallback(() => {
    if (!navigationPending.current) {
      return;
    }

    navigationPending.current = false;
    window.clearTimeout(fallbackTimer.current);
    window.clearTimeout(resetTimer.current);
    setPhase("revealing");
    resetTimer.current = window.setTimeout(
      () => setPhase("idle"),
      REVEAL_DURATION,
    );
  }, []);

  useEffect(() => {
    const start = () => {
      window.clearTimeout(resetTimer.current);
      window.clearTimeout(fallbackTimer.current);
      navigationPending.current = true;
      startedAt.current = performance.now();
      setPhase("covering");
      fallbackTimer.current = window.setTimeout(reveal, 1500);
    };

    window.addEventListener(TRANSITION_EVENT, start);
    return () => {
      window.removeEventListener(TRANSITION_EVENT, start);
      window.clearTimeout(resetTimer.current);
      window.clearTimeout(fallbackTimer.current);
    };
  }, [reveal]);

  useEffect(() => {
    if (!navigationPending.current) {
      return;
    }

    const remainingCoverTime = Math.max(
      0,
      COVER_DURATION - (performance.now() - startedAt.current),
    );
    resetTimer.current = window.setTimeout(reveal, remainingCoverTime);
  }, [pathname, reveal]);

  return (
    <>
      <div className="page-transition" data-phase={phase} aria-hidden="true">
        <div className="page-transition-panel page-transition-panel-lime" />
        <div className="page-transition-panel page-transition-panel-teal" />
      </div>
      <div key={pathname} className="page-content-enter w-full">
        {children}
      </div>
    </>
  );
}