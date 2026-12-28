import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";

export const metadata: Metadata = { title: "Terms | AegisCloud", description: "Terms for this demo site." };

export default function TermsPage() {
  return (
    <PageShell title="Terms" intro="This website is a portfolio demonstration.">
      <div className="mx-auto max-w-7xl px-5 pb-20">
        <div className="max-w-2xl space-y-4 leading-relaxed">
          <p>No product or service is sold here. Company names, quotes, figures and dashboard data are invented for illustration.</p>
          <p>Articles are general information and are not professional security advice.</p>
        </div>
      </div>
    </PageShell>
  );
}
