import Band from "./Band";

/** Heading plus one paragraph. */
export default function Section({ eyebrow, title, text, tone }: { eyebrow: string; title: string; text: string; tone?: "paper" | "void" }) {
  return (
    <Band eyebrow={eyebrow} tone={tone} lines={[title]}>
      <p className="mt-6 max-w-2xl text-lg text-fg-dim">{text}</p>
    </Band>
  );
}
