export interface Project {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  github?: string;
  liveUrl?: string;
  image?: string;
  featured?: boolean;
  type: "engineering" | "client";
}

export const projects: Project[] = [
  {
    id: "driftguard",
    title: "DriftGuard",
    category: "Cloud Operations",
    shortDescription: "An AWS automation project designed to detect infrastructure changes and surface configuration drift.",
    description: "DriftGuard continuously monitors AWS CloudTrail and EventBridge events to cross-reference provisioned resources with Terraform state files, generating actionable alerts before infrastructure configuration drift causes downtime or security liabilities.",
    technologies: ["AWS Lambda", "Terraform", "EventBridge", "CloudTrail", "Python", "IAM"],
    github: "https://github.com/Shahzaib175",
    featured: true,
    type: "engineering",
  },
  {
    id: "costradar",
    title: "CostRadar",
    category: "FinOps & Cost Optimization",
    shortDescription: "AWS cost monitoring framework built to surface wasted cloud spend and idle resources.",
    description: "CostRadar aggregates AWS Cost Explorer data and queries unattached EBS volumes, idle EC2 instances, and unutilized Elastic IPs to automatically produce weekly right-sizing recommendations.",
    technologies: ["AWS Cost Explorer", "Python", "CloudWatch", "Terraform", "SNS"],
    github: "https://github.com/Shahzaib175",
    featured: true,
    type: "engineering",
  },
  {
    id: "medistack",
    title: "MediStack",
    category: "Infrastructure as Code",
    shortDescription: "Automated 3-tier cloud architecture deployment with isolated VPC networks and container security scanning.",
    description: "A production-ready infrastructure blueprint automating private/public subnets, NAT Gateways, ALB setups, and container orchestration with security scanning integrated into every commit.",
    technologies: ["Terraform", "AWS ECS", "Docker", "GitHub Actions", "Trivy", "CloudFront"],
    github: "https://github.com/Shahzaib175",
    featured: true,
    type: "engineering",
  },
];
