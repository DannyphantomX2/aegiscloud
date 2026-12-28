import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "About | AegisCloud",
  description: "The story behind AegisCloud, a fictional cloud security company.",
};

const values = [
  ["Clarity", "Show teams what matters first."],
  ["Control", "People approve what automation may do."],
  ["Honesty", "Say what the product can and can’t see."],
];

export default function AboutPage() {
  return (
    <PageShell title="Security teams deserve a clear view" intro="AegisCloud is a fictional company, created for a portfolio project. Its story: help growing teams understand their cloud before small gaps become incidents.">
      <dl className="mx-auto grid max-w-7xl gap-4 px-5 py-12 md:grid-cols-3">
        {values.map(([name, text]) => (
          <div key={name} className="rounded-2xl border border-white/10 bg-surface p-7">
            <dt className="font-heading text-xl font-bold text-teal">{name}</dt>
            <dd className="mt-3 text-muted">{text}</dd>
          </div>
        ))}
      </dl>
      <FinalCTA />
    </PageShell>
  );
}
