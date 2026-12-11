import Band from "./Band";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

const items = [
  ["01", "Continuous, not occasional", "Looking after someone should not depend on the next appointment."],
  ["02", "Alerts, not noise", "We surface what matters and stay quiet when nothing does."],
  ["03", "People first", "Technology that fits into daily life and respects the person it looks after."],
];

export default function Approach() {
  return (
    <Band id="approach" eyebrow="How we think" lines={["Three ideas", "we build around."]}>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {items.map(([n, t, b], i) => (
          <Reveal key={n} delay={i * 90}>
            <Tilt className="h-full">
              <div className={`bento flex h-full flex-col gap-10 p-8 ${i === 0 ? "feature-dark border-transparent" : "hover:-translate-y-0.5 hover:border-fg"}`}>
                <span className={`font-mono text-5xl ${i === 0 ? "text-accent-glow" : "text-accent"}`}>{n}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{t}</h3>
                  <p className={`mt-3 leading-7 ${i === 0 ? "text-white/70" : "text-fg-dim"}`}>{b}</p>
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Band>
  );
}
