import type { ReactNode } from "react";
import MaskReveal from "./MaskReveal";
import Parallax from "./Parallax";
import Reveal from "./Reveal";

export default function Band({ id, eyebrow, lines, children, tone = "paper", page = false }: { id?: string; eyebrow: string; lines: ReactNode[]; children?: ReactNode; tone?: "paper" | "void"; page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section id={id} className={`section-rule px-5 sm:px-10 ${page ? "pb-20 pt-32 sm:pb-24 sm:pt-36" : "py-20 sm:py-24"} ${tone === "void" ? "bg-base/75" : ""}`}>
      <div className="mx-auto w-full max-w-[1320px]">
        <Parallax distance={20}>
          <Reveal><p className="kicker script">{eyebrow}.</p></Reveal>
          <Heading className="mt-4 max-w-4xl font-display text-[clamp(2.25rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">
            <MaskReveal lines={lines} />
          </Heading>
        </Parallax>
        {children}
      </div>
    </section>
  );
}
