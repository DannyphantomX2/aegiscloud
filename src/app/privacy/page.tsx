import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";

export const metadata: Metadata = { title: "Privacy | AegisCloud", description: "How this demo site handles data." };

export default function PrivacyPage() {
  return (
    <PageShell title="Privacy" intro="AegisCloud is a fictional company. This is a portfolio demo.">
      <div className="mx-auto max-w-7xl px-5 pb-20">
        <div className="max-w-2xl space-y-4 leading-relaxed">
          <p>The demo form sends what you type to the server to check it. The site’s code logs only the company size and area of interest you choose. It does not save your name, email, company or message.</p>
          <p>The hosting provider may keep its own technical logs, such as IP addresses. Please don’t enter sensitive information.</p>
        </div>
      </div>
    </PageShell>
  );
}
