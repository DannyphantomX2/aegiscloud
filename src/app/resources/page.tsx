import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Resources | AegisCloud",
  description: "Short, practical articles on cloud security.",
};

export default function ResourcesPage() {
  return (
    <PageShell title="Resources" intro="Short, practical reading on cloud security.">
      <ul className="mx-auto grid max-w-7xl gap-4 px-5 py-12 md:grid-cols-3">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/resources/${a.slug}`} className="block h-full rounded-2xl border border-white/10 bg-surface p-7 hover:border-blue/60">
              <h2 className="text-xl font-bold">{a.title}</h2>
              <p className="mt-3 text-sm text-muted">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
