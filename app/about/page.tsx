import type { Metadata } from "next";
import Band from "../components/Band";
import Cards from "../components/Cards";
import Cta from "../components/Cta";
import Section from "../components/Section";
import { phases } from "../content";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

const beliefs = [
  { title: "Scope before schematics", body: "Agree what the device must do before designing it." },
  { title: "Test, then claim", body: "A result counts when it has been measured." },
  { title: "One connected system", body: "Board, firmware and app are designed together." },
];

export default function About() {
  return (
    <>
      <Band page eyebrow="About" lines={["One team,", "board to dashboard."]}>
        <p className="mt-10 max-w-2xl text-lg text-fg-dim">Adagard is an electronics and software product development company. We are currently working on Aegis, a medical wearable.</p>
      </Band>
      <Section eyebrow="Our story" title="How we started." text="Adagard began with a simple aim: build devices that notice what people miss. Our team brings hardware, firmware and software under one roof." tone="void" />
      <Band eyebrow="What we believe" lines={["What we hold to."]}><Cards items={beliefs} /></Band>
      <Band eyebrow="How we work" tone="void" lines={["From scope to units."]}><Cards items={phases.map(([title, body]) => ({ title, body }))} /></Band>
      <Band eyebrow="Global capability" lines={["Where we are."]}>
        <Cards items={[{ title: "Colombo", body: "Hardware, firmware and software engineering." }, { title: "Remote", body: "Scoping and project reviews with clients anywhere." }]} />
      </Band>
      <Cta />
    </>
  );
}
