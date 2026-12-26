"use client";

import { useEffect, useRef } from "react";

// A smooth two-part cursor: a small dot that tracks tightly, and an outer ring
// that trails with easing and grows over interactive elements. Desktop + fine
// pointer only; respects reduced motion.
const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, summary, label';

export function MouseTrail() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!fine || !dot || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx;
    let dy = my;
    let rx = mx;
    let ry = my;
    let hovering = false;
    let down = false;
    let shown = false;
    let raf = 0;

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const render = () => {
      // dot tracks tightly; ring trails with easing
      dx = lerp(dx, mx, reduce ? 1 : 0.4);
      dy = lerp(dy, my, reduce ? 1 : 0.4);
      rx = lerp(rx, mx, reduce ? 1 : 0.18);
      ry = lerp(ry, my, reduce ? 1 : 0.18);
      const scale = hovering ? 1.9 : down ? 0.8 : 1;
      dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      hovering = Boolean((e.target as Element | null)?.closest?.(INTERACTIVE));
      ring.classList.toggle("cursor-ring--hover", hovering);
    };
    const onDown = () => {
      down = true;
    };
    const onUp = () => {
      down = false;
    };
    const onLeave = () => {
      shown = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
