import Band from "./Band";
import Reveal from "./Reveal";

export default function Teaser() {
  return (
    <Band id="next" eyebrow="New and next" lines={["Our first product", "is in development."]}>
      <Reveal delay={120}>
        <p className="mt-10 max-w-2xl text-[clamp(1.05rem,1.5vw,1.3rem)] leading-snug text-fg-dim">
          We&apos;re building it carefully and testing it properly before it reaches anyone. Join the waitlist and we&apos;ll tell you first.
        </p>
      </Reveal>
    </Band>
  );
}
