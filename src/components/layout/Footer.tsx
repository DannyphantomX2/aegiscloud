import Link from "next/link";

const links = [
  ["Platform", "/platform"],
  ["Solutions", "/solutions"],
  ["Resources", "/resources"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:justify-between">
        <div>
          <p className="font-heading text-lg font-bold">
            Aegis<span className="text-teal">Cloud</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            A fictional company, built as a portfolio demo.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-cloud">{label}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
