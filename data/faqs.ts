export interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "Do you work with startups and growing teams?",
    answer:
      "Yes. We work with early-stage and growing companies to build clean cloud foundations that scale smoothly without unnecessary cost or operational complexity.",
  },
  {
    question: "Can ByteOps work alongside our existing development team?",
    answer:
      "Absolutely. We collaborate directly with in-house engineers to provision infrastructure, build CI/CD pipelines and implement security controls while your developers stay focused on shipping features.",
  },
  {
    question: "Do you accept international engagements?",
    answer:
      "Yes. ByteOps is based in Lahore, Pakistan, and works remotely with founders, CTOs and technical teams across North America, Europe, the Middle East and Pakistan. Our working hours overlap well with the UK and Gulf, and we arrange calls in your time zone.",
  },
  {
    question: "Do you work with companies in Pakistan?",
    answer:
      "Yes. We help Pakistani startups, software houses and businesses run reliable, cost-efficient AWS environments. See our Pakistan page for details.",
  },
  {
    question: "Do you only work with AWS?",
    answer:
      "AWS is our primary specialization. We also work with containerized and Terraform-based workloads using Docker and Kubernetes, and we will tell you honestly if something is outside our depth.",
  },
  {
    question: "How do you help reduce AWS cloud costs?",
    answer:
      "We analyze resource utilization, unattached storage, over-provisioned instances and architectural bottlenecks, then implement rightsizing, commitment planning and idle-resource cleanup. You get an itemized report before anything changes.",
  },
  {
    question: "How are engagements priced?",
    answer:
      "Most work is a fixed-scope project or a monthly retainer, quoted after a free scoping call so you know the cost before we start. Staff augmentation by the day or hour is also available. See the Pricing page for how each model works.",
  },
  {
    question: "How do you handle access to our AWS account and code?",
    answer:
      "We ask for least-privilege roles instead of admin or root keys, start audits read-only, use MFA, avoid sharing long-lived credentials and list everything we touched at the end so you can revoke access. We are happy to sign your NDA first.",
  },
  {
    question: "How does the 15-Day Satisfaction Commitment work?",
    answer:
      "You can evaluate our technical work and communication during the initial 15 days of an engagement. If you are not satisfied with the agreed initial milestone, you will not be charged for that initial covered period, subject to the terms of the service agreement.",
  },
];
