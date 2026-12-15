"use client";
import { reducedMotion } from "./motion";
import { useRef, type ReactNode } from "react";

/** Card leans toward the cursor. Mouse only; touch and reduced-motion get a plain div. */
export default function Tilt({ children, className = "", max = 4 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = () => matchMedia("(pointer: fine)").matches && !reducedMotion();
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || !ok()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = "transform 80ms linear";
    el.style.transform = `rotateX(${-y * 2 * max}deg) rotateY(${x * 2 * max}deg)`;
  };
  const leave = () => {
    const el = ref.current; if (!el) return;
    el.style.transition = "transform 500ms cubic-bezier(0.22,1,0.36,1)";
    el.style.transform = "";
  };
  return (
    <div className={className} style={{ perspective: 900 }}>
      <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="h-full">{children}</div>
    </div>
  );
}
