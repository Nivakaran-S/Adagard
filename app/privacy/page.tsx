import type { Metadata } from "next";
import Band from "../components/Band";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

const sections = [["What we collect", "Only what you send us, such as your name, email address and message."], ["How we use it", "To reply to you and to work on your enquiry."], ["Who we share it with", "Our email provider. We do not sell your data."], ["How long we keep it", "As long as the conversation or project needs, then we delete it."], ["Your rights", "Write to contact@adagard.com to see, correct or delete your data."]];

export default function Privacy() {
  return (
    <Band page eyebrow="Privacy" lines={["Privacy policy."]}>
      <div className="mt-10 max-w-2xl space-y-8">
        {sections.map(([h, t]) => (
          <div key={h}><h2 className="text-xl font-semibold">{h}</h2><p className="mt-2 text-fg-dim">{t}</p></div>
        ))}
      </div>
    </Band>
  );
}
