"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Server, ShieldCheck, Terminal, Cpu, Cloud } from "lucide-react";

export function CloudJourney() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  const stages = [
    {
      title: "Code & Build",
      category: "Continuous Delivery",
      desc: "Automated test runs & dependency security scans trigger on every commit.",
      icon: Terminal,
      pos: "top-10 left-[10%]",
    },
    {
      title: "DevSecOps Gates",
      category: "Pipeline Security",
      desc: "SAST/DAST checks scan container images before deployment to staging.",
      icon: ShieldCheck,
      pos: "top-32 left-[38%]",
    },
    {
      title: "IaC Provisioning",
      category: "Terraform & AWS",
      desc: "Immutable cloud infrastructure provisioned via modular code.",
      icon: Cpu,
      pos: "top-12 left-[65%]",
    },
    {
      title: "Observability",
      category: "Monitoring & FinOps",
      desc: "Prometheus & Grafana track performance metrics and cloud spend.",
      icon: Server,
      pos: "top-36 left-[88%]",
    },
  ];

  return (
    <section id="journey" ref={containerRef} className="py-28 bg-slate-950 border-b border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Cloud className="w-4 h-4" />
            <span>Interactive Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase font-['Quantico']">
            The Automated Cloud Journey
          </h2>
          <p className="mt-3 text-slate-400 text-sm">
            Scroll to see how ByteOps automates software delivery pipelines.
          </p>
        </div>

        {/* Scroll Interactive SVG Path */}
        <div className="relative h-[480px] w-full hidden md:block">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 300" fill="none">
            <path
              d="M 50 100 C 200 20, 300 220, 450 140 C 600 60, 700 220, 950 100"
              stroke="#1e293b"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <motion.path
              d="M 50 100 C 200 20, 300 220, 450 140 C 600 60, 700 220, 950 100"
              stroke="url(#cyan-gradient)"
              strokeWidth="6"
              strokeLinecap="round"
              style={{ pathLength }}
            />
            <defs>
              <linearGradient id="cyan-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#15BCDF" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
          </svg>

          {/* Floating Stage Cards */}
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div key={stage.title} className={`absolute ${stage.pos} transform -translate-x-1/2 w-64 group`}>
                <div className="p-5 bg-slate-900/90 border border-slate-800 group-hover:border-cyan-500/60 rounded-2xl shadow-xl backdrop-blur-md transition-all duration-300 group-hover:-translate-y-2">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold">{stage.category}</span>
                      <h3 className="text-sm font-bold text-white uppercase">{stage.title}</h3>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{stage.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile View Stack */}
        <div className="grid grid-cols-1 gap-6 md:hidden">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div key={stage.title} className="p-5 bg-slate-900 border border-slate-800 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase">Stage 0{idx + 1}</span>
                    <h3 className="text-base font-bold text-white uppercase">{stage.title}</h3>
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{stage.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
