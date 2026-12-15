import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Band from "../components/Band";
import Cta from "../components/Cta";
import { services } from "../content";

export const metadata: Metadata = { title: "Services", alternates: { canonical: "/services" } };

export default function Services() {
  return (
    <>
      <Band page eyebrow="Services" lines={["Engineering,", "idea to production."]} />
      {services.map((s, i) => (
        <Band key={s.id} id={s.id} eyebrow={`0${i + 1}`} tone={i % 2 ? "paper" : "void"} lines={[s.title]}>
          <p className="mt-6 max-w-2xl text-lg text-fg-dim">{s.body}</p>
          <Image src={`/images/services/${s.id}.webp`} alt="" width={800} height={500} className="mt-8 h-auto w-full max-w-2xl rounded-3xl" />
          <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
            {s.points.map((p) => <li key={p} className="border-l-2 border-accent pl-4">{p}</li>)}
          </ul>
          <Link href={`/services/${s.id}`} className="label mt-8 inline-block !text-accent">Explore {s.title} →</Link>
        </Band>
      ))}
      <Cta />
    </>
  );
}
