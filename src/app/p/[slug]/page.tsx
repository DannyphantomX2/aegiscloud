import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getPage, getSlugs, type Block } from "@/lib/sanity";

// Cache Components needs at least one entry here
export async function generateStaticParams() {
  const slugs = await getSlugs();
  return (slugs.length ? slugs : ["example"]).map((slug) => ({ slug }));
}

function RenderBlock({ block }: { block: Block }) {
  switch (block._type) {
    case "heroBlock":
      return (
        <header className="py-12">
          <h1 className="text-4xl font-bold md:text-6xl">{block.heading}</h1>
          <p className="mt-4 text-lg text-muted">{block.text}</p>
        </header>
      );
    case "textBlock":
      return (
        <section className="py-6">
          <h2 className="text-2xl font-bold">{block.heading}</h2>
          <p className="mt-3 leading-relaxed whitespace-pre-line">{block.text}</p>
        </section>
      );
    case "ctaBlock":
      return (
        <section className="my-10 rounded-2xl border border-blue/50 bg-blue/10 p-8 text-center">
          <h2 className="text-2xl font-bold">{block.heading}</h2>
          <Link href="/contact" className="mt-5 inline-block rounded-lg bg-blue px-6 py-3 font-semibold text-white">Book a Demo</Link>
        </section>
      );
    default:
      return null;
  }
}

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();
  return page.blocks?.map((b) => <RenderBlock key={b._key} block={b} />) ?? null;
}

export default function CmsRoute({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 py-8">
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
          <Content params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
