import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function PageShell({
  title,
  intro,
  children,
}: Readonly<{ title: string; intro: string; children?: React.ReactNode }>) {
  return (
    <>
      <Navbar />
      <main>
        <header className="mx-auto max-w-7xl px-5 pt-20 pb-6">
          <h1 className="max-w-3xl text-4xl font-bold md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>
        </header>
        {children}
      </main>
      <Footer />
    </>
  );
}
