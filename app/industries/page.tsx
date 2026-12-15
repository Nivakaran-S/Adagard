import type { Metadata } from "next";
import Band from "../components/Band";
import Cards from "../components/Cards";
import Cta from "../components/Cta";
import { industries } from "../content";

export const metadata: Metadata = { title: "Industries", alternates: { canonical: "/industries" } };

export default function Industries() {
  return (
    <>
      <Band page eyebrow="Industries" lines={["Built for", "where it is used."]}>
        <Cards items={industries.map((i) => ({ ...i, href: `/industries/${i.id}`, image: `/images/industries/${i.id}.webp` }))} />
      </Band>
      <Cta />
    </>
  );
}
