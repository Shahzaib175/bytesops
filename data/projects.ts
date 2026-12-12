export interface Project {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  problem: string;
  approach: string[];
  value: string;
  technologies: string[];
  /** Direct repository URL. Leave undefined until the exact repo is public. */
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
    shortDescription:
      "AWS automation that detects out-of-band infrastructure changes and surfaces configuration drift.",
    description:
      "DriftGuard monitors AWS CloudTrail and EventBridge events and cross-references provisioned resources with Terraform state, generating actionable alerts before configuration drift causes downtime or security exposure.",
    problem:
      "Infrastructure managed with Terraform quietly drifts when someone changes a resource in the console during an incident. The next apply then overwrites the fix or breaks production, and nobody knows why.",
    approach: [
      "Listen to CloudTrail events through EventBridge to catch manual changes as they happen.",
      "Compare live resources with Terraform state using Lambda functions written in Python.",
      "Send actionable alerts that say what changed, who changed it and which resource is affected.",
      "Provision the whole detector itself with Terraform and least-privilege IAM.",
    ],
    value:
      "Turns invisible, risky console changes into reviewed, traceable events, a common audit and reliability concern for teams using Infrastructure as Code.",
    technologies: ["AWS Lambda", "Terraform", "EventBridge", "CloudTrail", "Python", "IAM"],
    featured: true,
    type: "engineering",
  },
  {
    id: "costradar",
    title: "CostRadar",
    category: "FinOps & Cost Optimization",
    shortDescription:
      "AWS cost monitoring that surfaces wasted spend and idle resources with weekly rightsizing recommendations.",
    description:
      "CostRadar aggregates AWS Cost Explorer data and looks for unattached EBS volumes, idle EC2 instances and unused Elastic IPs, producing weekly rightsizing recommendations.",
    problem:
      "Cloud waste accumulates slowly: forgotten volumes, idle instances and unused addresses. Teams usually notice only when the monthly bill jumps.",
    approach: [
      "Pull cost and usage data from AWS Cost Explorer on a schedule.",
      "Query for unattached volumes, idle compute and unused Elastic IPs with Python.",
      "Use CloudWatch metrics to check how heavily resources are actually used.",
      "Deliver a weekly summary via SNS, with infrastructure defined in Terraform.",
    ],
    value:
      "Makes waste visible every week instead of every quarter, the kind of analysis behind our AWS Cost Optimization service.",
    technologies: ["AWS Cost Explorer", "Python", "CloudWatch", "Terraform", "SNS"],
    featured: true,
    type: "engineering",
  },
  {
    id: "medistack",
    title: "MediStack",
    category: "Infrastructure as Code",
    shortDescription:
      "Automated 3-tier AWS deployment with isolated VPC networking and container security scanning on every commit.",
    description:
      "A production-style infrastructure blueprint that automates private and public subnets, NAT gateways, load balancing and container orchestration, with security scanning built into every commit.",
    problem:
      "Sensitive workloads need isolated networks and security checks from day one, but many teams build the network by hand and add scanning later, or never.",
    approach: [
      "Define VPC, public and private subnets, NAT gateways and an application load balancer in Terraform.",
      "Run the application on AWS ECS behind CloudFront.",
      "Build and push containers with GitHub Actions.",
      "Scan every container image with Trivy as part of the pipeline.",
    ],
    value:
      "A repeatable reference for how we approach secure 3-tier AWS deployments for clients: isolated by default, automated end to end.",
    technologies: ["Terraform", "AWS ECS", "Docker", "GitHub Actions", "Trivy", "CloudFront"],
    featured: true,
    type: "engineering",
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
