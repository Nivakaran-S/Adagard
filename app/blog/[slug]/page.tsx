import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Band from "../../components/Band";
import Cta from "../../components/Cta";
import { posts } from "../../content";

export const generateStaticParams = () => posts.map((x) => ({ slug: x.id }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const x = posts.find((i) => i.id === slug);
  return { title: x?.title, alternates: { canonical: `/blog/${slug}` } };
}

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const x = posts.find((i) => i.id === slug);
  if (!x) notFound();
  return (
    <>
      <Band page eyebrow="Article" lines={[x.title]}>
        <div className="mt-10 max-w-2xl space-y-5 text-lg text-fg-dim">
          {x.text.map((t) => <p key={t}>{t}</p>)}
        </div>
        <Image src={`/images/blog/${x.id}.webp`} alt="" width={800} height={500} priority className="mt-10 h-auto w-full max-w-4xl rounded-3xl" />
      </Band>
      <Cta />
    </>
  );
}
