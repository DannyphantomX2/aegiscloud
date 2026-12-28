"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(useGSAP);

const HeroScene = dynamic(() => import("@/three/HeroScene"), { ssr: false });

const words = (text: string) =>
  text.split(" ").map((w) => (
    <span key={w} className="word mr-[0.25em] inline-block">{w} </span>
  ));

export default function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out", duration: 0.6 } })
          .from(".badge", { y: 16, autoAlpha: 0 })
          .from(".word", { y: 30, autoAlpha: 0, stagger: 0.08 }, "-=0.3")
          .from(".copy", { y: 16, autoAlpha: 0 }, "-=0.3")
          .from(".cta", { y: 16, autoAlpha: 0, stagger: 0.1 }, "-=0.3")
          .from(".scene", { scale: 0.85, rotate: -8, autoAlpha: 0, duration: 1.2 }, 0.3);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 lg:min-h-[85vh] lg:grid-cols-2">
      <div>
        <p className="badge inline-flex items-center gap-2 rounded-full border border-teal/40 px-4 py-2 font-mono text-xs text-teal">
          <span className="size-2 rounded-full bg-teal" aria-hidden />
          INTELLIGENT CLOUD SECURITY
        </p>
        <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          <span className="block">{words("Your Cloud.")}</span>
          <span className="block text-blue">{words("Secured by Intelligence.")}</span>
        </h1>
        <p className="copy mt-6 max-w-lg leading-relaxed text-muted">
          Detect threats, eliminate vulnerabilities and protect your cloud infrastructure
          with AI-powered security.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <div className="cta">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-blue px-6 py-3 font-semibold text-white">
              Book a Demo <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="cta">
            <Link href="/platform" className="inline-block rounded-lg border border-blue/60 px-6 py-3 hover:bg-blue/10">
              Explore Platform
            </Link>
          </div>
        </div>
      </div>
      <div className="scene h-80 sm:h-96 lg:h-[34rem]">
        <HeroScene />
      </div>
    </section>
  );
}
