"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Cloud, LockKeyhole, ShieldAlert } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const metrics = [
  { label: "Security posture", value: 98, suffix: "%", note: "Up 2 points", icon: LockKeyhole },
  { label: "Open threats", value: 12, suffix: "", note: "Down 40% this week", icon: ShieldAlert },
  { label: "Cloud assets", value: 24.8, suffix: "K", note: "Up 12% this month", icon: Cloud },
];

const line =
  "M0 115 C40 100 55 65 95 95 S155 120 190 78 S250 105 300 65 S365 100 415 60 S475 90 520 45 S585 100 630 65 S670 85 700 30";

export default function DashboardPreview() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
        tl.from(".panel", { y: 60, autoAlpha: 0, duration: 0.7 })
          .from(".card", { y: 24, autoAlpha: 0, stagger: 0.12, duration: 0.5 }, "-=0.3")
          .from(".trend", { strokeDashoffset: 1, duration: 1.4 }, "-=0.2");

        // Count each number up from zero
        gsap.utils.toArray<HTMLElement>(".count").forEach((el) => {
          const end = Number(el.dataset.value);
          const decimals = Number.isInteger(end) ? 0 : 1;
          const state = { n: 0 };
          tl.to(state, {
            n: end,
            duration: 1.2,
            onUpdate: () => {
              el.textContent = state.n.toFixed(decimals);
            },
          }, 0.4);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-20">
      <h2 className="text-center text-3xl font-bold md:text-4xl">See your whole cloud in one place</h2>
      <p className="mt-3 text-center text-sm text-muted">Product preview with sample data.</p>

      <div className="panel mt-10 rounded-2xl border border-blue/50 bg-surface p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold">Security overview</h3>
          <p className="flex items-center gap-2 font-mono text-xs text-teal">
            <span className="size-2 rounded-full bg-teal" aria-hidden />
            All systems operational
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {metrics.map(({ label, value, suffix, note, icon: Icon }) => (
            <div key={label} className="card rounded-xl border border-white/10 bg-navy p-5">
              <p className="flex items-center gap-2 text-sm text-muted">
                <Icon size={18} className="text-blue" aria-hidden />
                {label}
              </p>
              <p className="mt-4 font-mono text-4xl font-bold">
                <span className="count" data-value={value}>{value}</span>
                {suffix}
              </p>
              <p className="mt-2 text-xs text-teal">{note}</p>
            </div>
          ))}
        </div>

        <div className="card mt-4 rounded-xl border border-white/10 bg-navy p-5">
          <p className="text-sm text-muted">Threat activity, last 24 hours</p>
          <svg viewBox="0 0 700 150" preserveAspectRatio="none" className="mt-4 h-36 w-full" role="img" aria-label="Sample threat activity trend">
            <path d={`${line} L700 150 L0 150 Z`} className="fill-blue/15" />
            <path d={line} pathLength={1} strokeDasharray={1} className="trend fill-none stroke-blue" strokeWidth={3} />
          </svg>
        </div>
      </div>
    </section>
  );
}
