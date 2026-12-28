// All company names are invented for this demo
const companies = ["Northwind Labs", "Kestrel Pay", "Lumen Grid", "Harborline", "Quanta Health"];

export default function TrustBar() {
  return (
    <section className="mx-auto max-w-7xl border-y border-white/10 px-5 py-8 text-center">
      <p className="font-mono text-xs tracking-widest text-muted">
        BUILT FOR TEAMS THAT CAN’T AFFORD BLIND SPOTS
      </p>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-10 gap-y-3 font-heading text-lg text-muted">
        {companies.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted">Fictional companies, shown for illustration.</p>
    </section>
  );
}
