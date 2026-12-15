import { projects } from "../content";
import Band from "./Band";
import Cards from "./Cards";

export default function Related({ exclude }: { exclude?: string }) {
  return (
    <Band eyebrow="Related work" tone="void" lines={["Related projects."]}>
      <Cards items={projects.filter((p) => p.id !== exclude).slice(0, 3).map((p) => ({ ...p, href: `/projects/${p.id}`, image: `/images/projects/${p.id}.webp`, tag: <span className="label">{p.sector}</span> }))} />
    </Band>
  );
}
