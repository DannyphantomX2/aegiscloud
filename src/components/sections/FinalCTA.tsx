"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FinalCTA() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".box", {
          scale: 0.95,
          autoAlpha: 0,
          duration: 0.7,
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-20">
      <div className="box rounded-3xl border border-blue/50 bg-blue/10 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold md:text-5xl">Make security your competitive advantage.</h2>
        <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue px-7 py-3 font-semibold text-white">
          Book a Demo <ArrowUpRight size={18} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
