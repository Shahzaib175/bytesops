export interface CompanyInfo {
  name: string;
  website: string;
  location: string;
  tagline: string;
  founder: {
    name: string;
    role: string;
    photo: string | null;
    linkedin: string;
    github: string;
    bio: string[];
    credentials: string[];
  };
  accessPractices: { title: string; detail: string }[];
}

export const company: CompanyInfo = {
  name: "ByteOps",
  website: "https://www.bytesops.com",
  location: "Lahore, Pakistan — Working with teams worldwide",
  tagline: "AWS • DevOps • DevSecOps",
  founder: {
    name: "Shahzaib Mehmood",
    role: "Founder & Lead Cloud Architect",
    photo: null, // Add e.g. "/images/founder.jpg" to show a photo on the About page
    linkedin: "https://www.linkedin.com/in/shahzaib-mehmood/",
    github: "https://github.com/Shahzaib175",
    bio: [
      "ByteOps is a hands-on cloud engineering practice led by Shahzaib Mehmood, an AWS Certified Solutions Architect – Associate. Every engagement is scoped, designed and delivered by an engineer who writes the Terraform and pipelines himself, not handed down a chain of account managers.",
      "The focus is deliberately narrow: AWS infrastructure, CI/CD automation, DevSecOps and cloud cost control. ByteOps builds reference projects in the open (drift detection, cost monitoring, secure 3-tier deployments) so prospective clients can judge the engineering before they ever book a call.",
    ],
    credentials: ["AWS Certified Solutions Architect – Associate"],
  },
  accessPractices: [
    {
      title: "Least-privilege access",
      detail:
        "We ask for scoped IAM roles, not root or admin keys. Audits start read-only, and write access is granted per task.",
    },
    {
      title: "No shared long-lived credentials",
      detail:
        "Cross-account roles and short-lived sessions are preferred over access keys. Secrets are never exchanged over chat or email.",
    },
    {
      title: "MFA and clean offboarding",
      detail:
        "Access uses MFA, and at the end of an engagement we list everything we touched so you can revoke it with confidence.",
    },
    {
      title: "NDA on request",
      detail:
        "We are happy to sign your NDA before seeing architecture diagrams, cost data or code.",
    },
  ],
};
