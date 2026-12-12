import { ArrowDown } from "lucide-react";

export function EngineeringApproach() {
  const steps = [
    { title: "Developer Commit", detail: "Code push to repository trigger" },
    { title: "Automated CI/CD", detail: "Build validation & automated tests" },
    { title: "DevSecOps Scanning", detail: "SAST, DAST & container check gates" },
    { title: "IaC Provisioning", detail: "Terraform state check & AWS apply" },
    { title: "Observability", detail: "CloudWatch, Prometheus & alert metrics" },
  ];

  return (
    <section id="process" className="py-16 bg-white border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
            Delivery Lifecycle
          </h2>
          <p className="text-2xl font-bold text-slate-900 mt-2">
            Structured pipeline engineering for clear, predictable releases.
          </p>
        </div>

        {/* Minimal Pipeline Visual */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((step, idx) => (
            <div key={step.title} className="flex flex-col items-center text-center">
              <div className="w-full bg-slate-50 border border-slate-200 p-4 rounded-md h-full flex flex-col justify-center">
                <span className="text-xs font-mono text-slate-400 mb-1">0{idx + 1}</span>
                <span className="text-sm font-bold text-slate-900">{step.title}</span>
                <span className="text-xs text-slate-500 mt-1">{step.detail}</span>
              </div>
              {idx < steps.length - 1 && (
                <ArrowDown className="w-4 h-4 text-slate-400 my-2 md:hidden" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
