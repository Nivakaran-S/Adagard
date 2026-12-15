import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Band from "../../components/Band";
import Cta from "../../components/Cta";
import Related from "../../components/Related";
import { services } from "../../content";

export const generateStaticParams = () => services.map((x) => ({ slug: x.id }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = services.find((i) => i.id === slug);
  return { title: x?.title, alternates: { canonical: `/services/${slug}` } };
}

export default async function Service({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const x = services.find((i) => i.id === slug);
  if (!x) notFound();
  return (
    <>
      <Band page eyebrow="Service" lines={[x.title]}>
        <p className="mt-8 max-w-2xl text-lg text-fg-dim">{x.body}</p>
        <Image src={`/images/services/${x.id}.webp`} alt="" width={800} height={500} priority className="mt-10 h-auto w-full max-w-4xl rounded-3xl" />
      </Band>
      <Band eyebrow="Capabilities" lines={["What is included."]}>
        <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
          {x.points.map((p) => <li key={p} className="border-l-2 border-accent pl-4">{p}</li>)}
        </ul>
      </Band>
      <Related />
      <Cta />
    </>
  );
}
