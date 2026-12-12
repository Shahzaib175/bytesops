import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title}: ${project.category} Reference Build`,
    description: project.shortDescription,
    alternates: { canonical: `/work/${project.id}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${siteConfig.url}/work/${project.id}`,
    author: { "@id": `${siteConfig.url}/#organization` },
    keywords: project.technologies.join(", "),
  };

  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <JsonLd data={jsonLd} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Engineering Work
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
            {project.category}
          </span>
          <span className="text-[10px] uppercase font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded">
            Reference build
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{project.title}</h1>
        <p className="mt-4 text-lg text-slate-300 leading-relaxed">{project.description}</p>

        <section className="mt-10 p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
          <h2 className="text-lg font-bold text-white mb-2">The problem</h2>
          <p className="text-sm text-slate-200 leading-relaxed">{project.problem}</p>
        </section>

        <section className="mt-6 p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
          <h2 className="text-lg font-bold text-white mb-4">The approach</h2>
          <ul className="space-y-3">
            {project.approach.map((a) => (
              <li key={a} className="flex items-start gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
          <h2 className="text-lg font-bold text-white mb-2">Why it matters for clients</h2>
          <p className="text-sm text-slate-200 leading-relaxed">{project.value}</p>
        </section>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono bg-slate-800 text-slate-200 border border-slate-700 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap gap-4 text-sm">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              <span>View repository</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-white"
          >
            <span>ByteOps on GitHub</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <CtaBanner
          title="Need something like this built for your team?"
          text="Tell us about your environment and we'll scope it, with a free first consultation and a written plan."
        />
      </div>
    </main>
  );
}
