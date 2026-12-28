import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import DashboardPreview from "@/components/sections/DashboardPreview";
import Capabilities from "@/components/sections/Capabilities";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Platform | AegisCloud",
  description: "Threat detection, vulnerability scanning, monitoring and incident response in one platform.",
};

export default function PlatformPage() {
  return (
    <PageShell title="One platform for your cloud security" intro="Find weak spots, watch your infrastructure and act on threats from a single view.">
      <DashboardPreview />
      <Capabilities />
      <FinalCTA />
    </PageShell>
  );
}
