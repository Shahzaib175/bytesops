import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ByteOps collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Privacy Policy</h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">What we collect</h2>
          <p>
            When you submit the contact form we receive the details you enter: name, work email,
            company name, optional website, the service you are interested in and your message. If
            you contact us on WhatsApp, we receive the information you choose to send.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">How we use it</h2>
          <p>
            We use your details only to respond to your enquiry and to prepare and deliver any
            services you request. We do not sell your information or use it for unrelated marketing.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Who processes it</h2>
          <p>
            Contact form messages are delivered to us by email through a transactional email provider
            (Resend). WhatsApp messages are handled by WhatsApp under its own terms. This website is
            hosted on a third-party hosting platform that may process technical request data such as
            IP addresses for security and delivery.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Client systems and credentials</h2>
          <p>
            During an engagement we may access your cloud accounts and code. We use least-privilege
            access, do not exchange credentials over chat or email, and remove access when work
            finishes. We will sign your NDA on request.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Cookies and analytics</h2>
          <p>This website does not currently use advertising cookies or third-party analytics.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Your choices</h2>
          <p>
            You can ask us to access, correct or delete the information you have sent us by
            contacting us on WhatsApp at {siteConfig.whatsappDisplay} or through the contact form.
          </p>
        </section>
      </div>
    </main>
  );
}
