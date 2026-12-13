"use client";
import { useState } from "react";
import MaskReveal from "./MaskReveal";
import Reveal from "./Reveal";

export default function Waitlist() {
  const [done, setDone] = useState(false);
  return (
    <section id="waitlist" className="section-rule px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto w-full max-w-[1320px]">
        <p className="label inline-flex items-center gap-2"><span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-live" />Waitlist open</p>
        <h2 className="mt-6 font-display text-[clamp(2.5rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.04em]">
          <MaskReveal lines={["Ready for care", <span key="b"><span className="script text-[1.1em] font-bold leading-none">that</span> notices?</span>]} />
        </h2>
        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-lg text-[clamp(1.05rem,1.5vw,1.3rem)] leading-snug text-fg-dim">Leave your email and we&apos;ll be in touch. No spam. Questions? Write to <a href="mailto:contact@adagard.com" className="text-accent underline underline-offset-4 hover:text-accent-hover">contact@adagard.com</a>.</p>
            {done ? (
              <p role="status" className="label text-accent">Thanks, we&apos;ve noted your interest.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
                <label htmlFor="email" className="sr-only">Email</label>
                <input id="email" type="email" required placeholder="you@example.com"
                  className="min-h-[48px] flex-1 rounded-full border border-fg/20 bg-raised px-6 text-sm outline-none focus:border-accent" />
                <button className="min-h-[48px] rounded-full bg-accent px-7 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover">Notify me →</button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
