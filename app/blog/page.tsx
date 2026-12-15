import type { Metadata } from "next";
import Band from "../components/Band";
import Cards from "../components/Cards";
import Cta from "../components/Cta";
import { posts } from "../content";

export const metadata: Metadata = { title: "Blog", alternates: { canonical: "/blog" } };

export default function Blog() {
  return (
    <>
      <Band page eyebrow="Blog" lines={["Notes from", "the bench."]}>
        <Cards items={posts.map((p) => ({ ...p, href: `/blog/${p.id}`, image: `/images/blog/${p.id}.webp` }))} />
      </Band>
      <Cta />
    </>
  );
}
