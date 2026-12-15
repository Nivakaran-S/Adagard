import type { Metadata } from "next";
import Band from "../components/Band";
import Cta from "../components/Cta";
import Section from "../components/Section";

export const metadata: Metadata = { title: "Signature engineering", alternates: { canonical: "/signature-engineering" } };

export default function SignatureEngineering() {
  return (
    <>
      <Band page eyebrow="Signature engineering" lines={["The hard parts,", "solved properly."]}>
        <p className="mt-8 max-w-2xl text-lg text-fg-dim">Three kinds of problem we like: little space, little power and noisy signals.</p>
      </Band>
      <Section eyebrow="01" title="Fitting radios into very little space" text="Antennas need room that small products do not have. We plan the antenna, ground and enclosure together and tune on the finished unit." tone="void" />
      <Section eyebrow="02" title="Making a small battery last" text="Every microamp counts. We budget current before the schematic and measure it on real hardware." tone="paper" />
      <Section eyebrow="03" title="Trusting noisy sensors" text="Affordable sensors drift. We model the error, filter it and check results against a reference." tone="void" />
      <Cta />
    </>
  );
}
