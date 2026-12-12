import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-slate-950 text-slate-100 py-24">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-white">That page doesn&apos;t exist</h1>
        <p className="mt-3 text-slate-300">
          The page may have moved. Try our services or get in touch and we&apos;ll point you to the right place.
        </p>
        <div className="mt-6 flex justify-center gap-4 text-sm font-semibold">
          <Link href="/services" className="text-cyan-400 hover:underline">Services</Link>
          <Link href="/contact" className="text-cyan-400 hover:underline">Contact</Link>
          <Link href="/" className="text-cyan-400 hover:underline">Home</Link>
        </div>
      </div>
    </main>
  );
}
