import Band from "./Band";
import Reveal from "./Reveal";

export default function Problem() {
  return (
    <Band id="problem" eyebrow="The problem" tone="void"
      lines={["Most problems at home", <span key="a" className="text-shine">are found late.</span>]}>
      <Reveal delay={120}>
        <p className="mt-10 max-w-2xl text-[clamp(1.05rem,1.5vw,1.3rem)] leading-snug text-fg-dim">
          Between visits, a lot changes quietly. Carers don&apos;t need more raw numbers. They need to know when something matters, and what to do next.
        </p>
      </Reveal>
    </Band>
  );
}
