import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Engagement",
  description: "A plain-language summary of how ByteOps engagements are scoped, delivered and billed.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="bg-slate-900 text-slate-100 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Terms of Engagement</h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
        <p>
          This page summarizes how ByteOps works with clients. The signed service agreement for each
          engagement is the governing document and takes priority over this summary.
        </p>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Scope and deliverables</h2>
          <p>
            Each engagement starts with a written scope that lists deliverables, timeline, required
            access and fees. Changes to scope are agreed in writing before work begins on them.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">15-Day Satisfaction Commitment</h2>
          <p>
            During the first 15 days you can evaluate our technical deliverables and communication.
            If you are not satisfied with the agreed initial milestone, you will not be billed for
            that initial covered period, as set out in the service agreement.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Access and confidentiality</h2>
          <p>
            You grant us only the access needed for the agreed work. We keep your systems, data and
            business information confidential and will sign a mutual NDA on request.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Ownership</h2>
          <p>
            Infrastructure code, pipelines and documentation we create for you are delivered into
            your repositories and accounts. Ownership terms are confirmed in the service agreement.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Payment</h2>
          <p>
            Fees, currency and payment schedule are stated in the scope and agreed before work
            begins. Retainers renew monthly and can be ended with notice as set out in the
            agreement.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-1">Limits</h2>
          <p>
            We work to professional standards and will tell you honestly about risks and
            limitations. We do not issue compliance certifications or act as an audit firm.
          </p>
        </section>
      </div>
    </main>
  );
}
