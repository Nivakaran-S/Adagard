"use client";
import { reducedMotion } from "./motion";
import { useEffect, useRef, type ReactNode } from "react";

/** Drifts at most `distance` px (max 24) as the element crosses the viewport; transform-only. */
export default function Parallax({ children, distance = 24, className = "" }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (reducedMotion()) return;
    const travel = Math.min(Math.abs(distance), 24);
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      el.style.transform = `translate3d(0, ${travel - 2 * travel * p}px, 0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [distance]);
  return <div ref={ref} className={className}>{children}</div>;
}
