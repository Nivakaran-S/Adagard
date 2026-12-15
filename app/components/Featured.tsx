import Image from "next/image";
import Link from "next/link";
import { projects } from "../content";
import Reveal from "./Reveal";

export default function Featured() {
  return (
    <div className="mt-14 grid gap-5 md:grid-cols-2">
      {projects.slice(0, 3).map((p, i) => (
        <Reveal key={p.id} delay={i * 90} className={i === 0 ? "md:col-span-2" : ""}>
          <Link href={`/projects/${p.id}`} className={`group feature-dark relative flex flex-col justify-end overflow-hidden rounded-3xl p-8 ${i === 0 ? "min-h-[420px]" : "min-h-[300px]"}`}>
            <Image src={`/images/projects/${p.id}.webp`} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050e15] via-[#050e15]/30 to-transparent" />
            <span className="label relative !text-accent-glow">{p.sector}</span>
            <h3 className="relative mt-3 font-display text-3xl font-semibold tracking-tight">{p.title}</h3>
            <p className="relative mt-2 max-w-xl text-white/70">{p.body}</p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
