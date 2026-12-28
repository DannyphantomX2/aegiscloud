"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  { title: "Connect infrastructure", text: "Link your cloud accounts with limited, read-only access." },
  { title: "Analyse security posture", text: "Map assets and check them for weak settings." },
  { title: "Detect threats", text: "Flag suspicious activity and rank it by risk." },
  { title: "Respond automatically", text: "Run approved actions to contain the problem." },
];

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // The line fills as you scroll; the page itself scrolls normally
        gsap.from(".progress", {
          scaleY: 0,
          ease: "none",
          scrollTrigger: { trigger: ".steps", start: "top 70%", end: "bottom 60%", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".step").forEach((el) => {
          gsap.from(el, {
            x: 30,
            autoAlpha: 0,
            duration: 0.5,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto max-w-3xl px-5 py-20">
      <h2 className="text-3xl font-bold md:text-4xl">How it works</h2>
      <div className="steps relative mt-12">
        <div className="progress absolute top-0 left-4 h-full w-0.5 origin-top bg-teal" aria-hidden />
        <ol className="space-y-14">
          {steps.map((s, i) => (
            <li key={s.title} className="step relative pl-14">
              <span className="absolute left-0 flex size-9 items-center justify-center rounded-full border border-teal bg-navy font-mono text-sm text-teal">
                {i + 1}
              </span>
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
