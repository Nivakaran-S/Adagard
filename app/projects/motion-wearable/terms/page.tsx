import type { Metadata } from "next";
import Band from "../../../components/Band";

export const metadata: Metadata = { title: "App terms of service", alternates: { canonical: "/projects/motion-wearable/terms" } };

const sections = [["Use of the app", "The app provides training information for personal use."], ["Not medical advice", "It does not diagnose, treat or prevent any condition."], ["Safety", "Train within your limits and check the device before each session."], ["Changes", "We may update these terms and will note the date of the change."]];

export default function Page() {
  return (
    <Band page eyebrow="Motion-tracking wearable" lines={["App terms of service."]}>
      <div className="mt-10 max-w-2xl space-y-8">
        {sections.map(([h, t]) => (
          <div key={h}><h2 className="text-xl font-semibold">{h}</h2><p className="mt-2 text-fg-dim">{t}</p></div>
        ))}
      </div>
    </Band>
  );
}
