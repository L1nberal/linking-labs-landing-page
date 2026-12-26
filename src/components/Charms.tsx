"use client";

import { useEffect, useRef } from "react";

/** Decoration only: small product charms on a cord. Hidden if WebGL is missing. */
export function Charms() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    let stop: (() => void) | undefined;
    let cancelled = false;
    // three.js is large, so it loads after the text is already on screen.
    import("@/scene/run")
      .then(async ({ run }) => {
        await document.fonts.ready;
        if (!cancelled) stop = run(canvas);
      })
      .catch(() => {
        canvas.hidden = true;
      });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return <canvas ref={ref} className="charms" aria-hidden="true" />;
}
