import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { faqs } from "@/data/faqs";
import { engagements } from "@/data/engagements";
import { company } from "@/data/company";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { EngineeringApproach } from "@/components/EngineeringApproach";
import { Contact } from "@/components/Contact";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Cpu,
  Terminal,
  Server,
  Layers,
  Cloud,
  Lock,
  Award,
} from "lucide-react";

export default function Home() {
  const techCategories = [
    { name: "AWS Cloud", category: "Infrastructure", icon: Server },
    { name: "Terraform", category: "IaC & Provisioning", icon: Layers },
    { name: "Docker", category: "Containerization", icon: Cpu },
    { name: "Kubernetes", category: "Orchestration", icon: Server },
    { name: "GitHub Actions", category: "CI/CD Pipeline", icon: Terminal },
    { name: "Jenkins", category: "Automation", icon: Terminal },
    { name: "Prometheus", category: "Observability", icon: Layers },
    { name: "Grafana", category: "Monitoring", icon: Layers },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-white">
      <JsonLd data={faqJsonLd} />
      {/* HERO SECTION */}
      <section className="relative border-b border-slate-800/80 py-24 lg:py-32 overflow-hidden bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,168,232,0.18),rgba(255,255,255,0))]">
        {/* Network Infrastructure Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headlines & Actions */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
                <Cloud className="w-4 h-4 text-cyan-400" />
                <span>AWS • DevOps • DevSecOps</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Cut your AWS bill.
                </span>{" "}
                Ship faster. Sleep through deployments.
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
                ByteOps is an AWS-certified DevOps and DevSecOps consultancy that builds automated, secure cloud infrastructure for startups and growing engineering teams. Fixed-scope projects, a free first consultation and a 15-day satisfaction commitment.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Get a Free AWS Cost &amp; Risk Review</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-medium text-slate-200 bg-slate-900/80 border border-slate-700 hover:bg-slate-800 rounded-lg transition-colors backdrop-blur-md"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1.5 text-slate-200 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  Engineering-First Operations
                </span>
                <span>•</span>
                <span>Remote-first from Lahore</span>
                <span>•</span>
                <span>Overlap with UK, Gulf &amp; US hours</span>
              </div>
            </div>

            {/* Right Column: AWS Certified Solutions Architect Badge Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="p-6 bg-slate-900/90 border border-cyan-500/30 rounded-2xl shadow-2xl backdrop-blur-md text-center relative group hover:border-cyan-400/60 transition-all">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition opacity"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-36 h-36 relative mb-4">
                    <Image
                      src="/images/aws-certified-solutions-architect-associate.png"
                      alt="AWS Certified Solutions Architect Associate"
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide">AWS Certified Solutions Architect</h3>
                  <p className="text-xs text-cyan-400 font-mono mt-1">Associate Verified Certification</p>
                  <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                    Credentialed expertise in designing secure, highly available AWS architecture.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TECH STACK SHOWCASE */}
      <section className="bg-slate-950 py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-800/80 pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">Our Toolchain</span>
              <h2 className="text-2xl font-bold text-white mt-1">Core Platforms & Technologies We Architect With</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Production-grade open-source and cloud native tools integrated directly into your infrastructure pipeline.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {techCategories.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="p-4 bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 rounded-xl transition-all group hover:bg-slate-900/90"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded">{tech.category}</span>
                  </div>
                  <div className="text-base font-bold text-white">{tech.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-slate-900/60 border-b border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="block text-xs font-bold text-cyan-400 uppercase tracking-widest">Capabilities</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              Cloud and DevOps engineering for teams that need to ship.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc) => (
              <div
                key={svc.slug}
                className="p-6 bg-slate-950/80 border border-slate-800 hover:border-cyan-500/50 rounded-xl transition-all flex flex-col justify-between group hover:shadow-xl hover:shadow-cyan-500/5"
              >
                <div>
                  <span className="text-[11px] font-mono text-cyan-400 uppercase font-semibold bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md inline-block mb-3">
                    {svc.category}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{svc.title}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{svc.shortDescription}</p>

                  <ul className="mt-5 space-y-2 text-xs text-slate-300">
                    {svc.capabilities.slice(0, 3).map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>See what&apos;s included</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/10 rounded-lg transition-colors"
            >
              <span>Browse all services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg transition-all"
            >
              <span>Not sure what you need? Talk to us</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* WHY WORK WITH US */}
      <section className="py-20 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="block text-xs font-bold text-cyan-400 uppercase tracking-widest">Why Work With Us</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Practical engineering, transparent operations.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            <div className="bg-slate-900/80 p-6 border-l-4 border-l-cyan-500 border-slate-800 rounded-r-xl">
              <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Practical Engineering
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                We design cloud solutions around your actual workload and business scale, avoiding artificial complexity or over-engineered infrastructure.
              </p>
            </div>
            <div className="bg-slate-900/80 p-6 border-l-4 border-l-cyan-500 border-slate-800 rounded-r-xl">
              <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                Automation First
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Repetitive manual deployment steps are replaced with reviewable, version-controlled Infrastructure as Code modules and CI/CD pipelines.
              </p>
            </div>
            <div className="bg-slate-900/80 p-6 border-l-4 border-l-cyan-500 border-slate-800 rounded-r-xl">
              <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-cyan-400" />
                Security Built-In
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Security auditing, IAM policy restriction, and container image scans are embedded directly into delivery pipelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      <EngineeringApproach />

      {/* FEATURED PROJECTS */}
      <section className="py-20 bg-slate-900/60 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="block text-xs font-bold text-cyan-400 uppercase tracking-widest">Engineering Work</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Reference builds that show how we engineer.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <div key={proj.id} className="p-6 bg-slate-950/80 border border-slate-800 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-cyan-400 font-bold">{proj.category}</span>
                    <span className="text-[10px] uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded font-semibold">
                      Reference build
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{proj.title}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{proj.shortDescription}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800">
                  <Link
                    href={`/work/${proj.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300"
                  >
                    <span>Read the problem, approach &amp; stack</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15-DAY SATISFACTION COMMITMENT */}
      <section className="py-16 bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Risk-Mitigated Engagement</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">15-Day Satisfaction Commitment</h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            &ldquo;Evaluate our technical deliverables and communication during the first 15 days of the project. If you are not satisfied with the agreed initial milestone, you won&apos;t be billed for that initial covered period.&rdquo;
          </p>
          <div className="mt-4 text-xs text-slate-500 font-mono">Subject to standard service agreement terms.</div>
        </div>
      </section>

      {/* HOW WE ENGAGE */}
      <section className="py-20 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="block text-xs font-bold text-cyan-400 uppercase tracking-widest">How we engage</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Pick the model that fits where you are.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagements.map((e) => (
              <div key={e.slug} className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl flex flex-col">
                <span className="text-[10px] font-mono uppercase text-cyan-400 font-semibold">{e.tag}</span>
                <h3 className="mt-2 text-lg font-bold text-white">{e.name}</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">{e.summary}</p>
                <p className="mt-auto pt-4 text-[11px] text-slate-400">{e.duration}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-400 hover:text-cyan-300">
              <span>See pricing &amp; engagement details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="py-16 bg-slate-900/60 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start gap-6">
          <div className="w-16 h-16 shrink-0 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xl font-extrabold text-white">
            {company.founder.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Who you&apos;ll work with</h2>
            <p className="text-xl font-bold text-white mt-1">{company.founder.name}, {company.founder.role}</p>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">{company.founder.bio[0]}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <span className="inline-flex items-center gap-1.5 text-cyan-300 font-semibold">
                <Award className="w-4 h-4" /> {company.founder.credentials[0]}
              </span>
              <Link href="/about" className="text-cyan-400 hover:underline font-semibold">About ByteOps</Link>
              <a href={company.founder.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-slate-900/60 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="block text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">FAQ</span>
          <h2 className="text-3xl font-extrabold text-white mb-8">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-slate-800 pb-6">
                <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
