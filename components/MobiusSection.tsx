import Link from "next/link";
import { Zap, LayoutGrid, CheckCircle2, Shield } from "lucide-react";

export function MobiusSection() {
  return (
    <section id="cicd" className="bg-white text-slate-900 border-b border-gray-200 py-20 font-['Quantico']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-gray-200 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600">
              * AUTOMATED DELIVERY / ZERO MAINTENANCE
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-none uppercase">
              The pipeline that runs itself
            </h2>
            <p className="text-base text-slate-600 leading-relaxed font-sans max-w-lg">
              ByteOps automates continuous delivery pipelines from source code to production — zero manual releases, full visibility, zero downtime.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/contact" className="px-6 py-3.5 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-colors">
                Start Free Consultation
              </Link>
              <Link href="/services/devops" className="px-6 py-3.5 border border-slate-900 text-slate-900 font-bold text-xs uppercase tracking-widest hover:bg-slate-100 transition-colors">
                See How It Works
              </Link>
            </div>
          </div>

          {/* Right Sculptural Asset Placeholder */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full h-80 bg-slate-100 border border-gray-300 rounded-lg flex items-center justify-center p-8 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
              <div className="relative z-10">
                <span className="text-4xl font-mono font-black text-slate-800">AUTOMATED CI/CD</span>
                <p className="text-xs font-mono text-slate-500 mt-2">HIGH-AVAILABILITY DEPLOYMENT MATRIX</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Feature Grid */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4 space-y-2">
            <h3 className="text-xl font-bold text-slate-900 uppercase">
              Built for teams that ship code, not tickets.
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Set it once. ByteOps handles drift detection, secret management, and environment provisioning on its own.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-4 gap-6">
            
            <div className="border-l border-gray-200 pl-4 space-y-2">
              <Zap className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900 uppercase">Real-time CI/CD</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                Sub-second test validation and automated build pipelines.
              </p>
            </div>

            <div className="border-l border-gray-200 pl-4 space-y-2">
              <LayoutGrid className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900 uppercase">Modular IaC</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                Reusable Terraform modules for AWS, Docker & EKS.
              </p>
            </div>

            <div className="border-l border-gray-200 pl-4 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900 uppercase">Zero Downtime</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                Blue/green deployments with rollback guarantees.
              </p>
            </div>

            <div className="border-l border-gray-200 pl-4 space-y-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900 uppercase">SOC 2 Ready</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                DevSecOps gates with SAST/DAST container scans.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
