import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import DashboardPreview from "@/components/sections/DashboardPreview";
import Capabilities from "@/components/sections/Capabilities";
import HowItWorks from "@/components/sections/HowItWorks";
import CustomerSuccess from "@/components/sections/CustomerSuccess";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <DashboardPreview />
        <Capabilities />
        <HowItWorks />
        <CustomerSuccess />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
