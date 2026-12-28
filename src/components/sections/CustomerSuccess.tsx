"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const outcomes = [
  { value: "60%", label: "faster incident response" },
  { value: "3x", label: "more assets monitored" },
  { value: "40%", label: "fewer critical findings" },
];

export default function CustomerSuccess() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".reveal", {
          y: 40,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-20">
      <h2 className="reveal text-3xl font-bold md:text-4xl">Customer success</h2>
      <p className="reveal mt-2 text-sm text-muted">
        Illustrative case study. The company, person and figures are fictional.
      </p>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <figure className="reveal rounded-2xl border border-white/10 bg-surface p-8">
          <blockquote className="font-heading text-2xl leading-snug">
            “We finally see every cloud account in one place, and our team knows what to fix first.”
          </blockquote>
          <figcaption className="mt-6 text-sm text-muted">Head of Security, Harborline</figcaption>
        </figure>

        <div className="reveal rounded-2xl border border-blue/40 bg-surface p-8">
          <h3 className="text-xl font-bold">How Harborline tightened its response</h3>
          <dl className="mt-6 space-y-5">
            {outcomes.map((o) => (
              <div key={o.label} className="flex items-baseline gap-4">
                <dt className="sr-only">{o.label}</dt>
                <dd className="w-24 font-mono text-3xl font-bold text-teal">{o.value}</dd>
                <dd className="text-muted" aria-hidden>{o.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
