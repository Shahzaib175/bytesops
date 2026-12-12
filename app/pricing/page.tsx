import type { Metadata } from "next";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { engagements } from "@/data/engagements";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Pricing & Engagement Models",
  description:
    "How ByteOps engagements work: AWS Cost & Risk Review, fixed-scope projects, managed DevOps retainers and dedicated engineers, with a 15-day satisfaction commitment.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">Pricing &amp; Engagement</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Clear scope. Clear price. No surprises.
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300 leading-relaxed">
          Every project is different, so we quote after a free scoping call, but you always know the
          engagement model, the deliverables and the cost before work starts. Pick the model that fits
          where you are.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {engagements.map((e) => (
            <article key={e.slug} className="p-6 bg-slate-950/80 border border-slate-800 rounded-xl flex flex-col">
              <span className="text-[11px] font-mono text-cyan-400 uppercase font-semibold bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md self-start">
                {e.tag}
              </span>
              <h2 className="mt-3 text-xl font-bold text-white">{e.name}</h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">{e.summary}</p>
              <p className="mt-3 text-xs text-slate-400">
                <span className="font-semibold text-slate-300">Best for:</span> {e.bestFor}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {e.includes.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-5 pt-4 border-t border-slate-800 text-xs space-y-1.5">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Timeline</dt>
                  <dd className="text-slate-200 text-right">{e.duration}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Pricing</dt>
                  <dd className="text-slate-200 text-right">{e.pricing}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <section className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-bold text-white">15-Day Satisfaction Commitment</h2>
            </div>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Evaluate our technical deliverables and communication during the first 15 days of a
              project. If you are not satisfied with the agreed initial milestone, you won&apos;t be
              billed for that initial covered period. Subject to the terms of the service agreement.
            </p>
          </div>
          <div className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
            <h2 className="text-lg font-bold text-white">Working with you, wherever you are</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>Clients in North America, Europe, the Middle East and Pakistan.</li>
              <li>Working hours overlap with the UK and Gulf, and we schedule calls in your time zone.</li>
              <li>Invoicing in USD for international clients and PKR for clients in Pakistan.</li>
              <li>NDA available before we see any architecture or data.</li>
            </ul>
          </div>
        </section>

        <p className="mt-8 text-sm text-slate-400">
          Not sure which model fits?{" "}
          <Link href="/contact" className="text-cyan-400 hover:underline">
            Start with a free consultation
          </Link>{" "}
          and we&apos;ll recommend one. Many teams begin with the AWS Cost &amp; Risk Review.
        </p>

        <CtaBanner />
      </div>
    </main>
  );
}
