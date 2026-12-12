import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "AWS & DevOps Consulting in Pakistan (Lahore)",
  description:
    "AWS and DevOps consulting for Pakistani startups, software houses and businesses: lower USD cloud bills, reliable deployments and secure pipelines. Based in Lahore.",
  alternates: { canonical: "/pakistan" },
};

const problems = [
  {
    title: "AWS bills in dollars, revenue in rupees",
    text: "Cloud costs hurt more when they are in USD. We find idle and oversized resources and cut avoidable spend.",
  },
  {
    title: "Deployments that depend on one person",
    text: "We replace manual releases with automated CI/CD so shipping a feature does not need a late-night hero.",
  },
  {
    title: "No DevOps engineer on the team yet",
    text: "A monthly retainer gives you a senior engineer for infrastructure and pipelines without a full-time hire.",
  },
  {
    title: "Customers asking about security",
    text: "Foreign clients send security questionnaires. We add the scanning, access control and backups that let you answer them.",
  },
];

export default function PakistanPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AWS & DevOps consulting in Pakistan",
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: { "@type": "Country", name: "Pakistan" },
    url: `${siteConfig.url}/pakistan`,
  };

  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <JsonLd data={jsonLd} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">For Pakistani businesses</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          AWS &amp; DevOps consulting in Pakistan
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300 leading-relaxed">
          ByteOps is based in Lahore and helps Pakistani startups, software houses and growing
          businesses run reliable, secure and cost-efficient AWS infrastructure, with an engineer in
          your time zone who you can reach on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
          >
            <span>WhatsApp us: {siteConfig.whatsappDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg transition-all"
          >
            <span>Book a free consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-white">Problems we solve for local teams</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {problems.map((p) => (
              <div key={p.title} className="p-5 bg-slate-950/70 border border-slate-800 rounded-xl">
                <h3 className="font-bold text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-300 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-white">Where most Pakistani teams start</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-200">
            {[
              "AWS Cost & Risk Review: find savings and gaps in your account in about a week",
              "CI/CD pipelines and Terraform so deployments are automated and repeatable",
              "Managed DevOps retainer for ongoing infrastructure care",
              "Migration from VPS or shared hosting to AWS",
            ].map((i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-slate-400">
            Pricing for Pakistan-based clients is in PKR. See{" "}
            <Link href="/pricing" className="text-cyan-400 hover:underline">
              engagement models
            </Link>{" "}
            or browse our{" "}
            <Link href="/services" className="text-cyan-400 hover:underline">
              services
            </Link>
            .
          </p>
        </section>

        <CtaBanner
          title="Let's look at your AWS setup together"
          text="Message us on WhatsApp or send the form. We'll reply with honest, practical feedback on your infrastructure and costs."
        />
      </div>
    </main>
  );
}
