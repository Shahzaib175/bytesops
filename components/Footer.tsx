import Link from "next/link";
import { siteConfig } from "@/config/site";
import { company } from "@/data/company";
import { services } from "@/data/services";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="space-y-3">
            <span className="font-bold text-lg text-white tracking-tight">
              Byte<span className="text-blue-400">Ops</span>
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">{siteConfig.tagline}</p>
            <p className="text-xs text-slate-400">{company.location}</p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/work" className="hover:text-white transition-colors">Engineering Work</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing &amp; Engagement</Link></li>
              <li><Link href="/pakistan" className="hover:text-white transition-colors">Pakistan</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About ByteOps</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">Services</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-3">Connect</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  GitHub Profile
                </a>
              </li>
              <li>
                <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LinkedIn Profile
                </a>
              </li>
              <li>
                <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  WhatsApp: {siteConfig.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} ByteOps. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms of Engagement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
