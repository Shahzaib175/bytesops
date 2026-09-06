export function TrustBar() {
  const technologies = [
    "AWS",
    "Terraform",
    "Docker",
    "Kubernetes",
    "GitHub Actions",
    "Jenkins",
    "Prometheus",
    "Grafana",
  ];

  return (
    <section className="bg-white border-b border-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 text-center sm:text-left">
          Core Technologies & Platforms We Work With
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-8 opacity-80 font-mono text-sm font-semibold text-slate-700">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded text-slate-800 hover:border-slate-300 transition-colors"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
