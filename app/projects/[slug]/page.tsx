import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Band from "../../components/Band";
import Cta from "../../components/Cta";
import Related from "../../components/Related";
import Section from "../../components/Section";
import { projects } from "../../content";

export const generateStaticParams = () => projects.map((x) => ({ slug: x.id }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = projects.find((i) => i.id === slug);
  return { title: x?.title, alternates: { canonical: `/projects/${slug}` } };
}

export default async function Project({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const x = projects.find((i) => i.id === slug);
  if (!x) notFound();
  return (
    <>
      <Band page eyebrow="Case study" lines={[x.title]}>
        <p className="mt-8 max-w-2xl text-lg text-fg-dim">{x.body}</p>
        <Image src={`/images/projects/${x.id}.webp`} alt="" width={800} height={500} priority className="mt-10 h-auto w-full max-w-4xl rounded-3xl" />
      </Band>
      <Section eyebrow="01" title="Challenge" text={x.challenge} />
      <Section eyebrow="02" title="Approach" text={x.approach} tone="void" />
      <Section eyebrow="03" title="Result" text={x.result} />
      <Section eyebrow="04" title="Sector" text={x.sector} tone="void" />
      <Section eyebrow="05" title="Tech stack" text={x.stack} />
      {x.id === "motion-wearable" && (
        <p className="px-5 py-8 text-center text-sm sm:px-10"><Link href="/projects/motion-wearable/privacy" className="underline">App privacy policy</Link> · <Link href="/projects/motion-wearable/terms" className="underline">App terms</Link></p>
      )}
      <Related exclude={x.id} />
      <Cta />
    </>
  );
}
