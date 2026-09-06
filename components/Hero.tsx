import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowRight, MessageSquare, ShieldCheck, Cpu } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-slate-50 border-b border-gray-200 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-6">
            <Cpu className="w-3.5 h-3.5" />
            <span>Cloud • DevOps • DevSecOps</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Reliable cloud infrastructure. Faster delivery. Stronger security.
          </h1>

          {/* Copy */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
            ByteOps helps startups and growing businesses design, automate, and secure their cloud infrastructure — from AWS foundations and CI/CD pipelines to DevSecOps automation and Kubernetes.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-slate-900 hover:bg-blue-600 rounded-md shadow-sm transition-colors"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-base font-medium text-slate-700 bg-white border border-gray-300 hover:bg-slate-100 rounded-md transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Subtext info */}
          <div className="mt-8 pt-6 border-t border-gray-200/80 flex items-center gap-6 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-slate-400" />
              Engineering-First Operations
            </span>
            <span>•</span>
            <span>Lahore, Pakistan — Working Worldwide</span>
          </div>
        </div>
      </div>
    </section>
  );
}
