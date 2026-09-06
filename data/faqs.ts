export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "Do you work with startups and growing teams?",
    answer: "Yes. We work extensively with early-stage and growing companies to design clean cloud foundations that scale smoothly without introducing unnecessary cost or operational complexity.",
  },
  {
    question: "Can ByteOps work alongside our existing development team?",
    answer: "Absolutely. We collaborate directly with in-house engineering teams to handle infrastructure provisioning, build CI/CD pipelines, and implement security controls while your developers stay focused on shipping features.",
  },
  {
    question: "Do you accept international engagements?",
    answer: "Yes. ByteOps is based in Lahore, Pakistan, and works remotely with founders, CTOs, and technical teams across North America, Europe, the Middle East, and worldwide.",
  },
  {
    question: "Do you only work with AWS?",
    answer: "AWS is our primary cloud specialization, but we also design, manage, and secure multi-cloud architectures, hybrid environments, and containerized deployments using industry-standard tools like Terraform, Docker, and Kubernetes.",
  },
  {
    question: "How do you help reduce AWS cloud costs?",
    answer: "We perform a thorough analysis of resource utilization, unattached storage, over-provisioned instances, and architectural bottlenecks to implement rightsizing, reserved capacity strategies, and idle resource cleanups.",
  },
  {
    question: "How does the 15-Day Satisfaction Commitment work?",
    answer: "You can evaluate our technical work and communication during the initial 15 days of an engagement. If you are not satisfied with the agreed delivery, you will not be charged for that initial covered period, subject to standard terms.",
  },
];
