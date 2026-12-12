import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact: Book a Free AWS & DevOps Consultation",
  description:
    "Book a free engineering consultation with an AWS-certified cloud engineer. Share your cloud, CI/CD or security challenge, or message ByteOps on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="bg-slate-900 py-12">
      <h1 className="sr-only">Contact ByteOps: book a free AWS and DevOps consultation</h1>
      <Contact />
    </main>
  );
}
