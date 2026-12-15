import type { Metadata } from "next";
import Band from "../components/Band";
import Cards from "../components/Cards";
import Cta from "../components/Cta";
import { services } from "../content";

export const metadata: Metadata = { title: "Capabilities", alternates: { canonical: "/capabilities" } };

export default function Capabilities() {
  return (
    <>
      <Band page eyebrow="Capabilities" lines={["What we can build."]}>
        <a href="/adagard-capabilities.pdf" download className="mt-10 inline-flex min-h-[48px] items-center rounded-full bg-accent px-7 text-sm font-medium text-white hover:bg-accent-hover">Download capabilities (PDF) ↓</a>
        <Cards items={services.map((s) => ({ title: s.title, body: s.points.join(" · "), href: `/services/${s.id}`, image: `/images/services/${s.id}.webp` }))} />
      </Band>
      <Cta />
    </>
  );
}
