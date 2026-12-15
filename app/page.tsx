import Aegis from "./components/Aegis";
import Band from "./components/Band";
import Cards from "./components/Cards";
import CountUp from "./components/CountUp";
import Featured from "./components/Featured";
import ReviewDeck from "./components/ReviewDeck";
import TechColumns from "./components/TechColumns";
import Cta from "./components/Cta";
import Hero from "./components/Hero";
import Reveal from "./components/Reveal";
import { faqs, phases, services, stats, strengths } from "./content";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />

      <Band eyebrow="Numbers" tone="void" lines={["At a glance."]}>
        <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([n, suffix, l]) => (
            <div key={l} className="bento flex flex-col-reverse gap-2 p-8">
              <dt className="label">{l}</dt>
              <dd className="font-mono text-5xl text-accent"><CountUp to={n} suffix={suffix} /></dd>
            </div>
          ))}
        </dl>
      </Band>

      <Band eyebrow="Signature strengths" lines={["Engineering beyond", "constraints."]}>
        <Cards items={strengths.map(([, title, body]) => ({ title, body }))} />
      </Band>

      <Band eyebrow="Core capabilities" tone="void" lines={["End-to-end electronic", "product development."]}>
        <Cards items={services.map((s) => ({ title: s.title, body: s.body, href: `/services/${s.id}`, image: `/images/services/${s.id}.webp` }))} />
      </Band>

      <Aegis />

      <Band eyebrow="Featured projects" lines={["Engineered for reality."]}>
        <Featured />
      </Band>

      <Band eyebrow="Technologies" tone="void" lines={["Technology competence."]}>
        <TechColumns />
      </Band>

      <Band eyebrow="How we work" lines={["A phased path from scope", "to delivered units."]}>
        <Cards items={phases.map(([title, body]) => ({ title, body }))} />
      </Band>

      <Band eyebrow="Testimonials" tone="void" lines={["What our clients say."]}>
        <ReviewDeck />
      </Band>

      <Band eyebrow="FAQ" lines={["Common questions."]}>
        <Reveal>
          <div className="mt-12 max-w-3xl divide-y divide-line border-y">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">{q}<span aria-hidden className="text-accent transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 leading-7 text-fg-dim">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </Band>

      <Cta />
    </>
  );
}
