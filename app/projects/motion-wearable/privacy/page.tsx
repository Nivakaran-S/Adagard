import type { Metadata } from "next";
import Band from "../../../components/Band";

export const metadata: Metadata = { title: "App privacy policy", alternates: { canonical: "/projects/motion-wearable/privacy" } };

const sections = [["Data on your phone", "Workout readings stay on your device unless you choose to sync them."], ["Account data", "An email address, used to sign in and restore your history."], ["Deleting your data", "Delete your account in the app or write to contact@adagard.com."]];

export default function Page() {
  return (
    <Band page eyebrow="Motion-tracking wearable" lines={["App privacy policy."]}>
      <div className="mt-10 max-w-2xl space-y-8">
        {sections.map(([h, t]) => (
          <div key={h}><h2 className="text-xl font-semibold">{h}</h2><p className="mt-2 text-fg-dim">{t}</p></div>
        ))}
      </div>
    </Band>
  );
}
