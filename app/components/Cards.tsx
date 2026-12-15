import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

type Card = { title: string; body: string; href?: string; tag?: React.ReactNode; image?: string };

export default function Cards({ items }: { items: Card[] }) {
  return (
    <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((c, i) => {
        const card = (
          <div className="group bento flex h-full flex-col items-start gap-6 overflow-hidden p-8 hover:-translate-y-0.5 hover:border-fg">
            {c.image && (
              <div className="-mx-8 -mt-8 self-stretch overflow-hidden">
                <Image src={c.image} alt="" width={800} height={500} className="h-auto w-full transition-transform duration-700 group-hover:scale-105" />
              </div>
            )}
            <span className="font-mono text-3xl text-accent">{String(i + 1).padStart(2, "0")}</span>
            {c.tag}
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-3 leading-7 text-fg-dim">{c.body}</p>
            </div>
          </div>
        );
        return (
          <Reveal key={c.title} delay={(i % 3) * 90}>
            <Tilt className="h-full">{c.href ? <Link href={c.href} className="block h-full">{card}</Link> : card}</Tilt>
          </Reveal>
        );
      })}
    </div>
  );
}
