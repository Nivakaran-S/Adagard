import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Band from "../../components/Band";
import Cta from "../../components/Cta";
import Related from "../../components/Related";
import { industries } from "../../content";

export const generateStaticParams = () => industries.map((x) => ({ slug: x.id }));

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = industries.find((i) => i.id === slug);
  return { title: x?.title, alternates: { canonical: `/industries/${slug}` } };
}

export default async function Industry({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const x = industries.find((i) => i.id === slug);
  if (!x) notFound();
  return (
    <>
      <Band page eyebrow={x.title} lines={[x.headline]}>
        <p className="mt-8 max-w-2xl text-lg text-fg-dim">{x.body}</p>
        <Image src={`/images/industries/${x.id}.webp`} alt="" width={800} height={500} priority className="mt-10 h-auto w-full max-w-4xl rounded-3xl" />
      </Band>
      <Related />
      <Cta />
    </>
  );
}
