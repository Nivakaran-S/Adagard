"use client";
import { reducedMotion } from "./motion";
import { Fragment, useEffect, useRef, type ReactNode } from "react";

/** Each line rises out of its own overflow mask. `immediate` = CSS rise on load; otherwise on scroll into view. */
export default function MaskReveal({ lines, immediate = false, stagger = 90, className = "" }: { lines: ReactNode[]; immediate?: boolean; stagger?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || immediate || reducedMotion()) return;
    if (root.getBoundingClientRect().top < innerHeight * 0.9) return;
    const els = [...root.querySelectorAll<HTMLElement>("[data-line]")];
    els.forEach((el) => (el.style.transform = "translateY(108%)"));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      els.forEach((el, i) => el.animate([{ transform: "translateY(108%)" }, { transform: "translateY(0)" }],
        { duration: 900, delay: i * stagger, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "forwards" }));
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(root);
    return () => { io.disconnect(); els.forEach((el) => (el.style.transform = "")); };
  }, [immediate, stagger]);

  return (
    <span ref={ref} className={`block ${className}`}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          <span className="mask-line">
            <span data-line className={`block ${immediate ? "animate-rise" : ""}`} style={immediate ? { animationDelay: `${0.12 + (i * stagger) / 1000}s` } : undefined}>{line}</span>
          </span>
          {i < lines.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
