export interface Service {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  capabilities: string[];
  technologies: string[];
  featured?: boolean;
}

export const services: Service[] = [
  {
    slug: "aws-cloud",
    title: "Cloud Engineering & Architecture",
    category: "Cloud Infrastructure",
    shortDescription: "Resilient, secure, and cost-efficient AWS infrastructure designed around your actual operational requirements.",
    description: "We architect, migrate, and modernize cloud environments using AWS Well-Architected guidelines to deliver reliability, fast application response times, and clear cost management.",
    capabilities: [
      "AWS Architecture & VPC Networking",
      "EC2, ECS, and EKS Orchestration",
      "Serverless Deployments (Lambda, API Gateway)",
      "Database Optimization (RDS, DynamoDB)",
      "CDN & Global Routing (CloudFront, Route 53)",
    ],
    technologies: ["AWS", "EC2", "ECS", "EKS", "Lambda", "RDS", "S3", "CloudFront", "VPC"],
    featured: true,
  },
  {
    slug: "devops",
    title: "DevOps & Deployment Automation",
    category: "CI/CD & Delivery",
    shortDescription: "Automated deployment pipelines that let software teams release updates predictably and safely.",
    description: "Eliminate manual release stress with standardized, test-backed CI/CD pipelines that automate building, testing, and deploying across staging and production environments.",
    capabilities: [
      "Automated CI/CD Pipeline Buildouts",
      "Zero-Downtime Release Strategies",
      "GitOps Workflows & Version Control Integration",
      "Environment Standardization (Dev, Staging, Prod)",
    ],
    technologies: ["GitHub Actions", "GitLab CI", "Jenkins", "Docker", "ArgoCD"],
    featured: true,
  },
  {
    slug: "infrastructure-as-code",
    title: "Infrastructure as Code (IaC) & Containers",
    category: "Automation",
    shortDescription: "Repeatable, version-controlled cloud environments managed purely through code modules.",
    description: "Replace manual console clicks with reusable, auditable code. Provision, modify, and destroy cloud environments consistently without human error.",
    capabilities: [
      "Modular Terraform & CloudFormation Codebases",
      "Infrastructure Drift Management & Auditing",
      "Dockerization & Container Optimization",
      "Kubernetes & Amazon EKS Cluster Management",
    ],
    technologies: ["Terraform", "AWS CloudFormation", "Docker", "Kubernetes", "Amazon EKS"],
    featured: true,
  },
  {
    slug: "devsecops",
    title: "DevSecOps & Cloud Security",
    category: "Security & Compliance",
    shortDescription: "Automated security checks embedded directly into your delivery pipeline before code reaches production.",
    description: "Prevent security liabilities early by integrating automated code scans, dependency auditing, container vulnerability checks, and strict IAM policies directly into developer workflows.",
    capabilities: [
      "Static & Dynamic Application Security Testing (SAST/DAST)",
      "Container Image & Vulnerability Scanning",
      "Automated Secrets Management & IAM Hardening",
      "Policy-as-Code Enforcement",
    ],
    technologies: ["SonarQube", "Snyk", "Trivy", "OWASP ZAP", "Checkov", "AWS IAM"],
    featured: true,
  },
  {
    slug: "cloud-cost-optimization",
    title: "Monitoring, Observability & Cloud FinOps",
    category: "Operations",
    shortDescription: "Full visibility into application health, infrastructure logs, and unnecessary cloud expenditure.",
    description: "Gain control over cloud costs while ensuring uptime. We implement metric monitoring, centralized logging, automated alerting, and actionable rightsizing strategies.",
    capabilities: [
      "AWS Cost Analysis & Waste Elimination",
      "Centralized Logging & Real-time Alerting",
      "Custom Dashboard Setup (Grafana / CloudWatch)",
      "Performance Bottleneck & Metrics Analysis",
    ],
    technologies: ["Prometheus", "Grafana", "AWS CloudWatch", "AWS Cost Explorer"],
    featured: true,
  },
  {
    slug: "managed-devops",
    title: "Compliance Infrastructure & Managed DevOps",
    category: "Managed Services",
    shortDescription: "Continuous infrastructure maintenance, deployment support, and operational health management.",
    description: "Partner with dedicated cloud engineers to keep your pipelines running smoothly, maintain security compliance, and resolve infrastructure issues promptly.",
    capabilities: [
      "Ongoing Infrastructure Support & Maintenance",
      "Audit-Ready Cloud Configuration Baseline",
      "Backup & Disaster Recovery Verification",
      "CI/CD Pipeline Upgrades & Maintenance",
    ],
    technologies: ["AWS", "Terraform", "GitHub Actions", "Docker", "Kubernetes"],
    featured: true,
  },
];
