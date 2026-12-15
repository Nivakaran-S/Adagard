import type { Metadata } from "next";
import Band from "../components/Band";
import Cards from "../components/Cards";
import Cta from "../components/Cta";
import { projects } from "../content";

export const metadata: Metadata = { title: "Projects", alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <>
      <Band page eyebrow="Projects" lines={["Selected work."]}>
        <Cards items={projects.map((p) => ({ ...p, href: `/projects/${p.id}`, image: `/images/projects/${p.id}.webp`, tag: <span className="label">{p.sector}</span> }))} />
      </Band>
      <Cta />
    </>
  );
}
