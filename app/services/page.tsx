import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "AWS, DevOps & DevSecOps Services",
  description:
    "AWS architecture, CI/CD automation, Terraform, Kubernetes/EKS, DevSecOps, cost optimization, migration and managed DevOps from an AWS-certified engineer.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">Services</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          AWS, DevOps &amp; DevSecOps services
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300 leading-relaxed">
          Focused engineering for teams that want lower cloud bills, faster and safer releases, and
          security built in. Every service starts with a free consultation and a written scope.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((svc) => (
            <article
              key={svc.slug}
              className="p-6 bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 rounded-xl transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-mono text-cyan-400 uppercase font-semibold bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md inline-block mb-3">
                  {svc.category}
                </span>
                <h2 className="text-xl font-bold text-white">{svc.title}</h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{svc.shortDescription}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {svc.outcomes.slice(0, 3).map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/services/${svc.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-cyan-400 hover:text-cyan-300"
              >
                <span>See what&apos;s included</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>

        <CtaBanner />
      </div>
    </main>
  );
}
