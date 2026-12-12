import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function CtaBanner({
  title = "Get a free AWS cost & risk review",
  text = "Tell us about your cloud setup. You'll get honest, technical feedback from an AWS-certified engineer, with no sales pitch.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mt-16 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 to-slate-800 p-8 sm:p-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{title}</h2>
      <p className="mt-3 max-w-2xl text-slate-300 leading-relaxed">{text}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg shadow-lg shadow-cyan-500/25 transition-all"
        >
          <span>Book a Free Consultation</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-200 bg-slate-900/80 border border-slate-700 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
