"use client";
import { reducedMotion } from "./motion";
import Image from "next/image";
import { useEffect, useRef } from "react";

const DETAILS = ["collar", "zip", "hem"];

/** Aegis tease: scroll slowly lifts the vest out of the dark. --p runs 0..1; 1 (still image) by default. */
export default function Aegis() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (reducedMotion()) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return (
    <section ref={ref} id="aegis" className="feature-dark relative h-[240vh] motion-reduce:h-auto" style={{ ["--p" as string]: 1 }}>
      <div className="sticky top-0 flex min-h-screen flex-col items-center justify-center gap-4 px-5 pb-8 pt-24 text-center motion-reduce:static">
        <p className="label !text-accent-glow">Currently working on</p>
        <h2 className="font-display text-[clamp(3rem,10vw,7rem)] font-semibold leading-none tracking-[-0.045em]">Aegis</h2>
        <p className="max-w-md text-white/70">A medical wearable, in development.</p>
        <Image src="/images/aegis/vest.webp" alt="The Aegis vest, shown in shadow" width={460} height={720}
          className="h-[34vh] w-auto" style={{ filter: "brightness(calc(0.12 + var(--p) * 0.6)) drop-shadow(0 0 22px rgba(79,195,207,calc(var(--p) * 0.55)))" }} />
        <div aria-hidden className="flex gap-4">
          {DETAILS.map((name, i) => (
            <Image key={name} src={`/images/aegis/${name}.webp`} alt="" width={400} height={400} className="h-20 w-20 rounded-2xl border border-white/10 sm:h-28 sm:w-28" style={{ opacity: `calc((var(--p) - ${0.25 + i * 0.2}) * 6)` }} />
          ))}
        </div>
        <a href="mailto:contact@adagard.com?subject=Aegis%20updates" className="inline-flex min-h-[48px] items-center rounded-full border border-white/40 px-7 text-sm font-medium transition-colors hover:bg-white hover:text-fg">Ask for Aegis updates →</a>
      </div>
    </section>
  );
}
