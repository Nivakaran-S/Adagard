import type { ReactNode } from "react";
import MaskReveal from "./MaskReveal";
import Parallax from "./Parallax";

export default function Band({ id, eyebrow, lines, children, tone = "paper" }: { id: string; eyebrow: string; lines: ReactNode[]; children?: ReactNode; tone?: "paper" | "void" }) {
  return (
    <section id={id} className={`section-rule px-5 py-20 sm:px-10 sm:py-24 ${tone === "void" ? "bg-base" : ""}`}>
      <div className="mx-auto w-full max-w-[1320px]">
        <Parallax distance={20}>
          <p className="label">{eyebrow}</p>
          <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.25rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">
            <MaskReveal lines={lines} />
          </h2>
        </Parallax>
        {children}
      </div>
    </section>
  );
}
