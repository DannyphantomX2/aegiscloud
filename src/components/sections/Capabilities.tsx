"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Radar, ScanSearch, Activity, Zap } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const items = [
  { title: "AI threat detection", text: "Spot unusual behaviour across accounts and workloads before it spreads.", icon: Radar },
  { title: "Cloud vulnerability scanning", text: "Find misconfigurations and exposed services, ranked by risk.", icon: ScanSearch },
  { title: "Real-time monitoring", text: "Watch your infrastructure from one live view.", icon: Activity },
  { title: "Automated incident response", text: "Contain threats with playbooks your team approves.", icon: Zap },
];

export default function Capabilities() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".item", {
          y: 40,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-20">
      <h2 className="text-3xl font-bold md:text-4xl">Core capabilities</h2>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ title, text, icon: Icon }) => (
          <li key={title} className="item">
            {/* Hover lift sits on the inner box so it doesn't clash with GSAP */}
            <div className="h-full rounded-xl border border-white/10 bg-surface p-6 transition hover:-translate-y-1 hover:border-blue/60">
              <Icon className="text-teal" aria-hidden />
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
