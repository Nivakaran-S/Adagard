import type { Metadata } from "next";
import Band from "../components/Band";
import { Message, Scheduler } from "../components/ContactForms";
import Section from "../components/Section";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

const checklist = ["What the device has to do", "Power source and target battery life", "Size limits", "Radios or connectivity", "Expected volume and timeline"];

export default function Contact() {
  return (
    <>
      <Band page eyebrow="Contact" lines={["Book a scoping call."]}>
        <Scheduler />
      </Band>
      <Band eyebrow="Inquiry" tone="void" lines={["Send a short message."]}>
        <Message />
      </Band>
      <Band eyebrow="Scoping checklist" lines={["Useful to include."]}>
        <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
          {checklist.map((c) => <li key={c} className="border-l-2 border-accent pl-4">{c}</li>)}
        </ul>
      </Band>
      <Section eyebrow="Direct channel" title="Reach us." text="contact@adagard.com · +94 11 000 0000 · Colombo, Sri Lanka" tone="void" />
    </>
  );
}
