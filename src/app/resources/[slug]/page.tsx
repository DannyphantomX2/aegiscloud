import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import { articles } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug);
};

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  return article ? { title: `${article.title} | AegisCloud`, description: article.summary } : {};
}

export default async function ArticlePage({ params }: Props) {
  const article = await find(params);
  if (!article) notFound();

  return (
    <PageShell title={article.title} intro={article.summary}>
      <article className="mx-auto max-w-7xl px-5 pb-20">
        <div className="max-w-2xl space-y-5 leading-relaxed">
          {article.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </article>
    </PageShell>
  );
}
