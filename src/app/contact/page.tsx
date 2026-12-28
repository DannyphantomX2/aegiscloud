import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DemoForm from "@/components/sections/DemoForm";

export const metadata: Metadata = {
  title: "Book a Demo | AegisCloud",
  description: "Request a walkthrough of the AegisCloud security platform.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-xl px-5 py-16">
        <h1 className="text-4xl font-bold">Book a demo</h1>
        <p className="mt-3 mb-10 text-muted">Tell us about your cloud setup.</p>
        <DemoForm />
      </main>
      <Footer />
    </>
  );
}
