import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Solutions | AegisCloud",
  description: "Cloud security use cases for fintech, healthcare, SaaS and e-commerce teams.",
};

const cases = [
  { industry: "Fintech", problem: "Payment systems are a constant target.", help: ["Watch for unusual account activity", "Rank exposed services by risk", "Keep a record of every response"] },
  { industry: "Healthcare", problem: "Patient data must stay private.", help: ["Find storage that is open to the public", "Flag unexpected access to records", "Review permissions regularly"] },
  { industry: "SaaS", problem: "Fast releases can introduce weak settings.", help: ["Scan new resources as they appear", "Send findings to the owning team", "Track posture between releases"] },
  { industry: "E-commerce", problem: "Downtime during busy periods costs sales.", help: ["Monitor infrastructure in real time", "Spot suspicious traffic patterns", "Contain incidents with approved playbooks"] },
];

export default function SolutionsPage() {
  return (
    <PageShell title="Security that fits your industry" intro="Four examples of how teams could use AegisCloud.">
      <div className="mx-auto grid max-w-7xl gap-4 px-5 py-12 md:grid-cols-2">
        {cases.map((c) => (
          <section key={c.industry} className="rounded-2xl border border-white/10 bg-surface p-8">
            <h2 className="text-2xl font-bold">{c.industry}</h2>
            <p className="mt-2 text-muted">{c.problem}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm marker:text-teal">
              {c.help.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <FinalCTA />
    </PageShell>
  );
}
