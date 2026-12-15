"use client";
import { useEffect, useRef } from "react";
import { reducedMotion } from "./motion";

const CELL = 12;

/** Drifting pixel clouds behind the hero; a click sends a ripple through them. Runs only while on screen. */
export default function PixelBlast() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const host = cv.parentElement!;
    const g = cv.getContext("2d")!;
    const still = reducedMotion();
    let timer = 0, ripple = { x: 0, y: 0, at: -1e9 };

    const draw = () => {
      const now = performance.now(), t = still ? 0 : now / 2600;
      const { width: w, height: h } = cv;
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#17707a";
      const age = (now - ripple.at) / 1000;
      for (let y = 0; y < h; y += CELL) {
        for (let x = 0; x < w; x += CELL) {
          let v = Math.sin(x / 150 + t) + Math.sin(y / 110 - t * 1.3) + Math.sin((x + y) / 190 + t * 0.7) - 0.5;
          v *= Math.min(1, (x / w) * 1.4); // quieter behind the headline
          if (age < 1.6) {
            const d = Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - age * 520);
            if (d < 50) v += (1 - d / 50) * (1.6 - age);
          }
          if (v <= 0) continue;
          const s = Math.min(6, v * 4);
          g.globalAlpha = Math.min(0.65, 0.2 + v * 0.3);
          g.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
    };

    const size = () => { cv.width = host.clientWidth; cv.height = host.clientHeight; draw(); };
    const stop = () => { clearInterval(timer); timer = 0; };
    const io = new IntersectionObserver(([e]) => {
      stop();
      // ponytail: 25 fps on a 2D canvas is plenty; move to WebGL only if the grid gets finer.
      if (e.isIntersecting && !still) timer = window.setInterval(draw, 40);
    });
    const click = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      ripple = { x: e.clientX - r.left, y: e.clientY - r.top, at: performance.now() };
    };
    size();
    io.observe(host);
    addEventListener("resize", size);
    host.addEventListener("pointerdown", click);
    return () => { stop(); io.disconnect(); removeEventListener("resize", size); host.removeEventListener("pointerdown", click); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10" />;
}
