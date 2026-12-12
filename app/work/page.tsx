import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Engineering Work: AWS, Terraform & DevSecOps Projects",
  description:
    "Reference builds from ByteOps: AWS drift detection, cost monitoring and a secure 3-tier Terraform deployment, with the problem, approach and stack explained.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">Engineering Work</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Reference builds you can inspect
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300 leading-relaxed">
          These are ByteOps reference projects: real AWS and Terraform engineering built to show how
          we approach drift, cost and secure deployments. Each page explains the problem, the approach
          and the stack. Client case studies will be added as engagements are completed and approved
          for publication.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <article
              key={proj.id}
              className="p-6 bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 rounded-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-cyan-400 font-bold">{proj.category}</span>
                  <span className="text-[10px] uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-semibold">
                    Reference build
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white">{proj.title}</h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{proj.shortDescription}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.technologies.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href={`/work/${proj.id}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-cyan-400 hover:text-cyan-300"
              >
                <span>Read the breakdown</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>

        <CtaBanner
          title="Want this kind of engineering in your account?"
          text="Book a free consultation and we'll tell you which of these approaches would help your environment most."
        />
      </div>
    </main>
  );
}
