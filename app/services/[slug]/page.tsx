import { services } from "@/data/services";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Services
        </Link>

        <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold block mb-2">
          {service.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {service.title}
        </h1>
        <p className="mt-4 text-lg text-slate-300 leading-relaxed">
          {service.description}
        </p>

        <div className="mt-10 p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl shadow-sm">
          <h2 className="text-lg font-bold text-white mb-4">Core Capabilities</h2>
          <ul className="space-y-3">
            {service.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-wrap gap-2">
          <span className="text-xs text-slate-400 font-medium self-center mr-2">
            Technologies used:
          </span>
          {service.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
