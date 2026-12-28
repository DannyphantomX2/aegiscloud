"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Menu, ShieldCheck, X } from "lucide-react";

gsap.registerPlugin(useGSAP);

const links = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  // Fade in from above, unless the visitor prefers reduced motion
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(header.current, { y: -24, autoAlpha: 0, duration: 0.6, ease: "power2.out" });
      });
    },
    { scope: header },
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-white/10 bg-navy/85 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5">
        <Link href="/" onClick={close} className="flex items-center gap-2 font-heading text-xl font-bold">
          <ShieldCheck className="text-blue" size={28} aria-hidden />
          <span>Aegis<span className="text-teal">Cloud</span></span>
        </Link>

        <nav aria-label="Main" className="hidden gap-8 text-sm text-muted md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-cloud">{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden items-center gap-1 rounded-lg bg-blue px-4 py-2.5 text-sm font-semibold text-white sm:flex">
            Book a Demo <ArrowUpRight size={16} aria-hidden />
          </Link>
          <button
            type="button"
            className="p-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col border-t border-white/10 px-5 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} className="py-3 text-muted">{l.label}</Link>
          ))}
          <Link href="/contact" onClick={close} className="mt-2 rounded-lg bg-blue py-3 text-center font-semibold text-white">
            Book a Demo
          </Link>
        </nav>
      )}
    </header>
  );
}
