import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { services, getService } from "@/data/services";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/CtaBanner";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.seoTitle} | ByteOps`,
      description: service.seoDescription,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const related = service.related
    .map((r) => getService(r))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.category,
    url: `${siteConfig.url}/services/${service.slug}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: "Worldwide",
  };

  const faqJsonLd = service.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${siteConfig.url}/services/${service.slug}`,
      },
    ],
  };

  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          All services
        </Link>

        <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold block mb-2">
          {service.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {service.title}
        </h1>
        <p className="mt-4 text-lg text-slate-300 leading-relaxed">{service.description}</p>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg shadow-lg shadow-cyan-500/25 transition-all"
          >
            <span>Discuss this service</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Who it's for + warning signs */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
            <h2 className="text-lg font-bold text-white mb-4">Who this is for</h2>
            <ul className="space-y-3">
              {service.audience.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
            <h2 className="text-lg font-bold text-white mb-4">Signs you need it</h2>
            <ul className="space-y-3">
              {service.signs.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm text-slate-200">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Capabilities */}
        <section className="mt-10 p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
          <h2 className="text-lg font-bold text-white mb-4">Core capabilities</h2>
          <ul className="space-y-3">
            {service.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Deliverables + outcomes */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
            <h2 className="text-lg font-bold text-white mb-4">What you get</h2>
            <ul className="space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl">
            <h2 className="text-lg font-bold text-white mb-4">What changes for your team</h2>
            <ul className="space-y-3">
              {service.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Process */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-white mb-4">How it works</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.process.map((step, i) => (
              <li key={step.title} className="p-5 bg-slate-950/70 border border-slate-800 rounded-xl">
                <span className="text-xs font-mono text-cyan-400">0{i + 1}</span>
                <h3 className="text-base font-bold text-white mt-1">{step.title}</h3>
                <p className="text-sm text-slate-300 mt-1 leading-relaxed">{step.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-slate-400">
            Covered by our{" "}
            <Link href="/pricing" className="text-cyan-400 hover:underline">
              15-Day Satisfaction Commitment
            </Link>
            .
          </p>
        </section>

        {/* Tools */}
        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-wrap gap-2">
          <span className="text-xs text-slate-400 font-medium self-center mr-2">Tools we use:</span>
          {service.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* FAQ */}
        {service.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-white mb-4">Common questions</h2>
            <div className="space-y-5">
              {service.faqs.map((f) => (
                <div key={f.question} className="border-b border-slate-800 pb-5">
                  <h3 className="font-bold text-white">{f.question}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-white mb-4">Related services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="p-4 bg-slate-950/70 border border-slate-800 hover:border-cyan-500/50 rounded-xl transition-colors"
                >
                  <span className="text-[11px] font-mono text-cyan-400 uppercase">{r.category}</span>
                  <div className="mt-1 text-sm font-bold text-white">{r.title}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <CtaBanner
          title={`Talk to an engineer about ${service.title.toLowerCase()}`}
          text="Share your setup and goals. We'll tell you honestly what is worth doing, what it involves, and whether we are the right fit."
        />
      </div>
    </main>
  );
}
