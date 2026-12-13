import Image from "next/image";
import MaskReveal from "./MaskReveal";
import Marquee from "./Marquee";
import Parallax from "./Parallax";

const chips = [
  { label: "Continuous", cls: "left-[-6%] top-[14%]", s: { "--r": "-6deg", "--dx": "10px", "--dy": "-16px" } },
  { label: "Calm alerts", cls: "right-[-4%] top-[26%]", s: { "--r": "5deg", "--dx": "-8px", "--dy": "-12px", animationDelay: "-2s" } },
  { label: "Private", cls: "left-[-8%] bottom-[24%]", s: { "--r": "4deg", "--dx": "12px", "--dy": "-10px", animationDelay: "-4s" } },
  { label: "Human first", cls: "right-[-2%] bottom-[12%]", s: { "--r": "-4deg", "--dx": "-10px", "--dy": "-14px", animationDelay: "-1s" } },
] as const;

const words = ["Sense the unseen", "Continuous", "Calm", "Private", "Human", "Reliable", "Early"];

const primary = "group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover";
const secondary = "inline-flex min-h-[48px] items-center gap-2 rounded-full border border-fg px-7 py-3 text-sm font-medium text-fg transition-colors duration-200 hover:bg-fg hover:text-void";

export default function Hero() {
  return (
    <section id="hero" className="relative px-5 pb-10 pt-[84px] sm:px-10 sm:pt-[92px]">
      <div className="mx-auto grid w-full max-w-[1320px] items-start gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="label animate-hero-in inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-live" />
            Waitlist open · adagard.com
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,6.1vw,6rem)] font-semibold leading-[0.96] tracking-[-0.045em]">
            <MaskReveal immediate lines={[
              "Care that",
              <span key="l"><span className="script text-[1.1em] font-bold leading-none">notices</span> before</span>,
              "it’s late.",
            ]} />
          </h1>
          <p className="animate-hero-in mt-8 max-w-xl text-[clamp(1.05rem,1.5vw,1.3rem)] leading-snug text-fg-dim" style={{ animationDelay: "0.5s" }}>
            Adagard senses what is easy to miss and turns it into calm, useful alerts for the families and carers of people living independently.
          </p>
          <div className="animate-hero-in mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "0.65s" }}>
            <a href="#waitlist" className={primary}>Join the waitlist <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span></a>
            <a href="#approach" className={secondary}>How we think</a>
          </div>
        </div>

        <Parallax distance={24}>
          <div className="animate-hero-in relative mx-auto w-full max-w-md lg:max-w-none" style={{ animationDelay: "0.3s" }}>
            <div className="feature-light relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line">
              <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(70% 55% at 50% 78%, rgba(79,195,207,0.45), transparent 70%)" }} />
              <Image src="/adagard-logo-8.svg" alt="Adagard logo" fill unoptimized priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-contain p-8" />
            </div>
            {chips.map((c) => (
              <span key={c.label} aria-hidden style={c.s as React.CSSProperties}
                className={`animate-drift absolute hidden rounded-full border border-fg/10 bg-white px-4 py-2 font-mono text-xs uppercase tracking-wider shadow-[0_10px_30px_-12px_rgba(11,11,11,0.35)] sm:block ${c.cls}`}>
                {c.label}
              </span>
            ))}
          </div>
        </Parallax>
      </div>

      <div className="-mx-5 mt-14 sm:-mx-10 sm:mt-16">
        <Marquee>
          {words.map((d) => (
            <span key={d} className="flex items-center gap-10 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-semibold tracking-tight">
              {d}<span className="h-2 w-2 rounded-full bg-accent-glow" aria-hidden />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
