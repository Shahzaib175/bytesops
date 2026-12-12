import type { Metadata } from "next";
import Link from "next/link";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { company } from "@/data/company";
import { siteConfig } from "@/config/site";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About ByteOps & Founder Shahzaib Mehmood",
  description:
    "ByteOps is a hands-on AWS, DevOps and DevSecOps practice in Lahore led by AWS Certified Solutions Architect Shahzaib Mehmood, working with teams worldwide.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { founder, accessPractices } = company;
  const initials = founder.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">About</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Senior cloud engineering, without the agency layers
        </h1>

        <section className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-xl text-center">
              <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-3xl font-extrabold text-white">
                {initials}
              </div>
              <h2 className="mt-4 text-lg font-bold text-white">{founder.name}</h2>
              <p className="text-xs text-cyan-400 font-mono mt-1">{founder.role}</p>
              <div className="mt-4 flex flex-col gap-2 text-sm">
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-slate-300 hover:text-white"
                >
                  LinkedIn <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={founder.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-slate-300 hover:text-white"
                >
                  GitHub <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-4 text-slate-300 leading-relaxed">
            {founder.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-2 space-y-2">
              {founder.credentials.map((c) => (
                <div key={c} className="inline-flex items-center gap-2 mr-3 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-semibold">
                  <Award className="w-4 h-4" />
                  {c}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-white">How we work</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
            <div className="p-5 bg-slate-950/70 border border-slate-800 rounded-xl">
              <h3 className="font-bold text-white mb-1">Practical over fancy</h3>
              <p className="text-slate-300">We design around your real workload and team size and will tell you when a simpler option beats the trendy one.</p>
            </div>
            <div className="p-5 bg-slate-950/70 border border-slate-800 rounded-xl">
              <h3 className="font-bold text-white mb-1">Everything as code</h3>
              <p className="text-slate-300">Infrastructure and pipelines live in your repositories, reviewed like any other change, so you are never locked in to us.</p>
            </div>
            <div className="p-5 bg-slate-950/70 border border-slate-800 rounded-xl">
              <h3 className="font-bold text-white mb-1">Clear scope, clear communication</h3>
              <p className="text-slate-300">Written scope, defined deliverables and regular updates, backed by our 15-Day Satisfaction Commitment.</p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            <h2 className="text-2xl font-bold text-white">How we handle your access</h2>
          </div>
          <p className="mt-3 text-slate-300">
            Cloud clients hand over the keys to their infrastructure. This is how we treat that
            responsibility.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
            {accessPractices.map((p) => (
              <div key={p.title} className="p-5 bg-slate-950/70 border border-slate-800 rounded-xl">
                <h3 className="font-bold text-white mb-1">{p.title}</h3>
                <p className="text-slate-300">{p.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 text-sm text-slate-300">
          <h2 className="text-2xl font-bold text-white mb-3">Where we work</h2>
          <p>
            {company.location}. We work remotely with teams across North America, Europe, the Middle
            East and Pakistan. See{" "}
            <Link href="/pricing" className="text-cyan-400 hover:underline">
              how engagements work
            </Link>{" "}
            or reach us directly on{" "}
            <a href={siteConfig.whatsapp} className="text-cyan-400 hover:underline" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            .
          </p>
        </section>

        <CtaBanner />
      </div>
    </main>
  );
}
