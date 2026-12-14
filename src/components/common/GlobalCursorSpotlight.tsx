import { useEffect, useRef } from "react";

/**
 * Isolated pointer ambient illumination.
 * Updates DOM style directly via requestAnimationFrame with zero React state updates.
 */
export function GlobalCursorSpotlight() {
  const spotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let active = false;

    const render = () => {
      rafId = 0;
      const el = spotRef.current;
      if (!el) return;
      el.style.background = `radial-gradient(640px circle at ${targetX}px ${targetY}px, rgba(239, 238, 233, 0.055), transparent 68%)`;
      el.style.opacity = active ? "1" : "0";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      active = true;
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    const onPointerLeave = () => {
      active = false;
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500"
    />
  );
}
