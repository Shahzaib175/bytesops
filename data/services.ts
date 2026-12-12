export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  audience: string[];
  signs: string[];
  capabilities: string[];
  deliverables: string[];
  process: { title: string; detail: string }[];
  outcomes: string[];
  technologies: string[];
  faqs: ServiceFaq[];
  related: string[];
  featured?: boolean;
}

const standardProcess = (build: string): Service["process"] => [
  {
    title: "Discovery call (free)",
    detail:
      "We review your current setup, pain points and goals, and agree what 'done' looks like before any work starts.",
  },
  {
    title: "Scoped plan",
    detail:
      "You receive a written scope with deliverables, timeline and the access we need, so there are no surprises.",
  },
  {
    title: "Build and review",
    detail: build,
  },
  {
    title: "Handover",
    detail:
      "Runbooks, documentation and a walkthrough so your team can operate everything without us. Ongoing support is optional.",
  },
];

export const services: Service[] = [
  {
    slug: "aws-cloud",
    title: "AWS Cloud Architecture & Engineering",
    category: "Cloud Infrastructure",
    shortDescription:
      "Reliable, secure and cost-aware AWS infrastructure designed around your real workload, not a generic template.",
    description:
      "We design and build AWS environments using the Well-Architected Framework so your application stays fast, available and secure as you grow, without paying for capacity you do not need.",
    seoTitle: "AWS Cloud Architecture & Consulting Services",
    seoDescription:
      "AWS-certified architecture for startups and growing teams: VPC design, ECS/EKS, Lambda, RDS and CloudFront built to the Well-Architected Framework. Free consultation.",
    audience: [
      "Startups launching or re-platforming on AWS",
      "Teams whose single-server setup is hitting its limits",
      "CTOs who want a second opinion on an existing AWS design",
    ],
    signs: [
      "Everything runs in one public subnet or one AZ",
      "Nobody is sure which resources belong to which environment",
      "Scaling or a traffic spike means an engineer logging in to fix it",
    ],
    capabilities: [
      "AWS Architecture & VPC Networking",
      "EC2, ECS, and EKS Orchestration",
      "Serverless Deployments (Lambda, API Gateway)",
      "Database Optimization (RDS, DynamoDB)",
      "CDN & Global Routing (CloudFront, Route 53)",
    ],
    deliverables: [
      "Architecture diagram and decision notes",
      "Multi-AZ network layout with private/public separation",
      "Infrastructure provisioned as code (Terraform)",
      "Scaling, backup and failover configuration",
      "Runbook for your team",
    ],
    process: standardProcess(
      "We build in small reviewable increments through your Git repository, so you see every change before it reaches production."
    ),
    outcomes: [
      "An environment you can rebuild from code in minutes",
      "Fewer outages caused by single points of failure",
      "Clear separation of dev, staging and production",
      "An architecture investors and enterprise customers can review",
    ],
    technologies: ["AWS", "EC2", "ECS", "EKS", "Lambda", "RDS", "S3", "CloudFront", "VPC"],
    faqs: [
      {
        question: "Can you review our existing AWS setup instead of rebuilding it?",
        answer:
          "Yes. An architecture review is a common starting point: we assess your current design against the Well-Architected Framework and give you a prioritized list of changes.",
      },
      {
        question: "Do you only build on AWS?",
        answer:
          "AWS is our primary specialization and where we are strongest. We can work with other clouds on containerized, Terraform-based workloads, but we will tell you honestly if a project is outside our depth.",
      },
    ],
    related: ["infrastructure-as-code", "cloud-cost-optimization", "aws-migration"],
    featured: true,
  },
  {
    slug: "devops",
    title: "DevOps & CI/CD Automation",
    category: "CI/CD & Delivery",
    shortDescription:
      "Automated, test-backed pipelines so your team releases small changes often, without downtime or late-night deploys.",
    description:
      "Replace manual, error-prone releases with standardized CI/CD pipelines that build, test and deploy to staging and production automatically, with safe rollbacks when something goes wrong.",
    seoTitle: "DevOps & CI/CD Pipeline Setup Services",
    seoDescription:
      "Zero-downtime CI/CD pipelines with GitHub Actions, GitLab CI, Jenkins and ArgoCD. Faster, safer releases for startups and engineering teams.",
    audience: [
      "Teams deploying by SSH, FTP or copy-paste",
      "Startups whose releases are slow, risky or dependent on one person",
      "Companies moving to containers and GitOps",
    ],
    signs: [
      "Releases happen on Fridays-at-midnight because they are scary",
      "A deploy depends on one engineer's laptop",
      "Staging and production behave differently",
    ],
    capabilities: [
      "Automated CI/CD Pipeline Buildouts",
      "Zero-Downtime Release Strategies",
      "GitOps Workflows & Version Control Integration",
      "Environment Standardization (Dev, Staging, Prod)",
    ],
    deliverables: [
      "Working pipelines for build, test and deploy",
      "Blue/green or rolling release strategy with rollback",
      "Environment configuration managed in code",
      "Branching and release workflow documented for your team",
    ],
    process: standardProcess(
      "We start with one service end to end, prove the pipeline, then roll the same pattern out across your remaining services."
    ),
    outcomes: [
      "Smaller, more frequent releases",
      "Deployments that no longer need a hero",
      "Quick, rehearsed rollbacks",
      "Developers spend their time on features, not release logistics",
    ],
    technologies: ["GitHub Actions", "GitLab CI", "Jenkins", "Docker", "ArgoCD"],
    faqs: [
      {
        question: "Which CI/CD tool do you recommend?",
        answer:
          "Usually the one that fits your existing code hosting: GitHub Actions for GitHub, GitLab CI for GitLab. Jenkins and ArgoCD make sense in specific cases, and we will explain the trade-offs.",
      },
      {
        question: "Can you add pipelines without disrupting our current releases?",
        answer:
          "Yes. We build the new pipeline alongside your current process and switch over only when you are comfortable.",
      },
    ],
    related: ["devsecops", "infrastructure-as-code", "kubernetes-eks"],
    featured: true,
  },
  {
    slug: "infrastructure-as-code",
    title: "Terraform & Infrastructure as Code",
    category: "Automation",
    shortDescription:
      "Version-controlled cloud environments you can review, repeat and rebuild, instead of clicking through the console.",
    description:
      "We turn hand-built infrastructure into reusable, auditable Terraform and CloudFormation code, so every change is reviewed, repeatable and reversible.",
    seoTitle: "Terraform & Infrastructure as Code Consulting",
    seoDescription:
      "Modular Terraform and CloudFormation, drift detection and Docker for AWS. Repeatable, auditable infrastructure without console clicking.",
    audience: [
      "Teams with an AWS account built by hand over the years",
      "Companies that need identical dev, staging and production",
      "Teams preparing for audits that ask how changes are controlled",
    ],
    signs: [
      "Nobody knows exactly what is running in the account",
      "Fixing production means editing things in the console",
      "Recreating the environment would take weeks",
    ],
    capabilities: [
      "Modular Terraform & CloudFormation Codebases",
      "Infrastructure Drift Management & Auditing",
      "Dockerization & Container Optimization",
      "Remote State, Locking & Safe Change Workflows",
    ],
    deliverables: [
      "Reusable Terraform modules in your repository",
      "Remote state with locking and environment separation",
      "Plan-and-review workflow in CI",
      "Drift detection so out-of-band changes are caught",
      "Dockerfiles for your services",
    ],
    process: standardProcess(
      "We inventory what exists, import it into code in safe stages, and verify with plan output that nothing changes unexpectedly."
    ),
    outcomes: [
      "Any environment can be recreated from code",
      "Every infrastructure change has an author and a review",
      "Drift is caught early instead of during an outage",
      "Onboarding a new engineer takes days, not weeks",
    ],
    technologies: ["Terraform", "AWS CloudFormation", "Docker", "Amazon ECR"],
    faqs: [
      {
        question: "Can you bring our existing resources under Terraform?",
        answer:
          "Yes. We import existing resources in stages and confirm with plan output that nothing is recreated or changed unexpectedly.",
      },
      {
        question: "Terraform or CloudFormation?",
        answer:
          "We usually recommend Terraform for flexibility and ecosystem, but we work with CloudFormation where a team already depends on it.",
      },
    ],
    related: ["aws-cloud", "devops", "devsecops"],
    featured: true,
  },
  {
    slug: "kubernetes-eks",
    title: "Kubernetes & Amazon EKS",
    category: "Containers & Orchestration",
    shortDescription:
      "Production-ready EKS clusters with sane defaults for networking, scaling, security and observability.",
    description:
      "We design, deploy and harden Kubernetes on Amazon EKS, and help you decide honestly whether you need Kubernetes at all or whether ECS or Lambda would serve you better.",
    seoTitle: "Kubernetes & Amazon EKS Consulting Services",
    seoDescription:
      "Production-grade Amazon EKS setup and hardening: autoscaling, ingress, GitOps with ArgoCD, monitoring and security. Or an honest ECS alternative.",
    audience: [
      "Teams adopting Kubernetes for the first time",
      "Companies with an EKS cluster that nobody fully trusts",
      "Startups unsure whether Kubernetes is worth the overhead",
    ],
    signs: [
      "The cluster was created from a tutorial and never hardened",
      "Pods restart or scale unpredictably",
      "Cluster upgrades are postponed because they feel risky",
    ],
    capabilities: [
      "EKS Cluster Design & Provisioning with Terraform",
      "Autoscaling, Ingress and Load Balancer Setup",
      "GitOps Delivery with ArgoCD",
      "Cluster Security Hardening and RBAC",
      "Monitoring with Prometheus & Grafana",
    ],
    deliverables: [
      "EKS cluster defined in code",
      "Deployment pipeline into the cluster",
      "Autoscaling and resource-limit baselines",
      "Dashboards and alerts for cluster health",
      "Upgrade and operations runbook",
    ],
    process: standardProcess(
      "We provision the cluster in code, deploy one workload through GitOps, then migrate remaining services in stages."
    ),
    outcomes: [
      "A cluster your team can operate and upgrade with confidence",
      "Predictable scaling and resource usage",
      "Cleaner, repeatable deployments through Git",
      "An honest recommendation if ECS is the better fit",
    ],
    technologies: ["Kubernetes", "Amazon EKS", "ArgoCD", "Helm", "Prometheus", "Grafana"],
    faqs: [
      {
        question: "Do we really need Kubernetes?",
        answer:
          "Often not. For many startups ECS or serverless is simpler and cheaper. We will tell you what fits your team size and workload before you commit.",
      },
    ],
    related: ["devops", "infrastructure-as-code", "devsecops"],
    featured: true,
  },
  {
    slug: "devsecops",
    title: "DevSecOps & Cloud Security",
    category: "Security & Compliance",
    shortDescription:
      "Security checks built into your pipeline, so vulnerabilities are caught before code reaches production.",
    description:
      "We embed automated code scanning, dependency auditing, container vulnerability checks and strict IAM policies into your developer workflow, so security becomes part of delivery instead of a last-minute scramble.",
    seoTitle: "DevSecOps & Cloud Security Services",
    seoDescription:
      "Embed SAST/DAST, container scanning, secrets management and IAM hardening in your CI/CD pipeline. DevSecOps for AWS startups and teams.",
    audience: [
      "Teams answering security questionnaires from enterprise customers",
      "Companies preparing for SOC 2, ISO 27001 or similar audits",
      "Engineering leads who want security without slowing releases",
    ],
    signs: [
      "Security review happens only right before a release, or never",
      "Secrets live in code, environment files or chat messages",
      "IAM permissions have grown wide over the years",
    ],
    capabilities: [
      "Static & Dynamic Application Security Testing (SAST/DAST)",
      "Container Image & Vulnerability Scanning",
      "Automated Secrets Management & IAM Hardening",
      "Policy-as-Code Enforcement",
      "Infrastructure Misconfiguration Scanning",
    ],
    deliverables: [
      "Security gates in your CI/CD pipeline",
      "Findings report with severity and recommended fixes",
      "IAM review with a least-privilege plan",
      "Secrets moved into a managed secrets store",
      "Policy-as-code rules for your infrastructure",
    ],
    process: standardProcess(
      "We add scanning in report-only mode first, tune out noise with your team, then turn on blocking gates for the findings that matter."
    ),
    outcomes: [
      "Vulnerabilities found in pull requests, not in production",
      "Evidence you can show customers and auditors",
      "A smaller blast radius when something is compromised",
      "Security that developers do not resent",
    ],
    technologies: ["SonarQube", "Snyk", "Trivy", "OWASP ZAP", "Checkov", "AWS IAM"],
    faqs: [
      {
        question: "Will security scanning slow our pipeline down?",
        answer:
          "Not noticeably when done well. We run fast checks on every pull request and heavier scans on a schedule or before release.",
      },
      {
        question: "Can you help us prepare for SOC 2 or ISO 27001?",
        answer:
          "We can implement the technical controls auditors look for, such as logging, access control, encryption, backups and change management. We are not an audit firm and do not issue certifications.",
      },
    ],
    related: ["devops", "infrastructure-as-code", "managed-devops"],
    featured: true,
  },
  {
    slug: "cloud-cost-optimization",
    title: "AWS Cost Optimization & FinOps",
    category: "FinOps & Cost Control",
    shortDescription:
      "Find and remove wasted AWS spend, then put guardrails and monitoring in place so the bill stays down.",
    description:
      "We analyze your AWS usage to find idle resources, oversized instances and avoidable architecture costs, then implement rightsizing, commitment planning and budget alerts so savings last.",
    seoTitle: "AWS Cost Optimization & FinOps Services",
    seoDescription:
      "Find idle resources, rightsize instances and cut your AWS bill, with budgets, alerts and dashboards that keep costs under control.",
    audience: [
      "Startups surprised by a rising AWS bill",
      "Teams that cannot say which service or environment drives cost",
      "Founders preparing for a funding round who want a tighter burn rate",
    ],
    signs: [
      "The monthly bill grows faster than traffic",
      "Nobody owns cost, and nothing is tagged",
      "Dev and test environments run around the clock",
    ],
    capabilities: [
      "AWS Cost Analysis & Waste Elimination",
      "Rightsizing & Savings Plan / Reserved Capacity Planning",
      "Budgets, Cost Anomaly Alerts & Tagging Strategy",
      "Custom Dashboards (Grafana / CloudWatch)",
      "Centralized Logging & Real-time Alerting",
    ],
    deliverables: [
      "Prioritized savings report ranked by effort and impact",
      "List of idle or unattached resources",
      "Rightsizing and commitment recommendations",
      "Budgets, alerts and cost dashboards",
      "Optional: we implement the approved changes for you",
    ],
    process: standardProcess(
      "We start with read-only access to billing and usage data, rank every finding by effort and impact, and only change what you approve."
    ),
    outcomes: [
      "A clear map of where your cloud money goes",
      "Quick wins you can apply the same week",
      "Alerts that catch surprise spend early",
      "Cost ownership across your team",
    ],
    technologies: ["AWS Cost Explorer", "AWS Budgets", "CloudWatch", "Prometheus", "Grafana"],
    faqs: [
      {
        question: "How much can we expect to save?",
        answer:
          "It depends entirely on your environment, and we will not promise a number before seeing your usage. The audit gives you a concrete, itemized estimate.",
      },
      {
        question: "What access do you need for a cost audit?",
        answer:
          "Read-only access to Cost Explorer and resource metadata is usually enough. We do not need to modify anything to produce the report.",
      },
    ],
    related: ["aws-cloud", "managed-devops", "aws-migration"],
    featured: true,
  },
  {
    slug: "aws-migration",
    title: "AWS Migration & Modernization",
    category: "Migration",
    shortDescription:
      "Move workloads to AWS, or modernize what you already run there, with a plan that limits downtime and risk.",
    description:
      "We plan and execute migrations from on-premise servers, shared hosting or other clouds to AWS, and modernize legacy deployments into containers, managed databases and automated pipelines.",
    seoTitle: "AWS Migration & Cloud Modernization Services",
    seoDescription:
      "Plan and execute low-downtime migrations to AWS from on-prem, VPS or other clouds, and modernize legacy apps into containers and managed services.",
    audience: [
      "Teams on VPS, shared hosting or on-premise servers",
      "Companies consolidating clouds",
      "Products outgrowing their first hosting provider",
    ],
    signs: [
      "Your hosting cannot scale or meet customer security requirements",
      "Backups and recovery are untested",
      "Deployments depend on manual server changes",
    ],
    capabilities: [
      "Migration Assessment & Cutover Planning",
      "Database Migration (RDS, DMS)",
      "Containerizing Legacy Applications",
      "Low-Downtime Cutover & Rollback Planning",
      "Post-Migration Optimization",
    ],
    deliverables: [
      "Migration plan with risks and rollback steps",
      "Target AWS architecture in code",
      "Rehearsed cutover",
      "Post-migration cost and performance review",
    ],
    process: standardProcess(
      "We rehearse the migration on a copy first, agree a cutover window with you, and keep a tested rollback path until you sign off."
    ),
    outcomes: [
      "Moved with minimal and planned downtime",
      "A cleaner, automated environment than the one you left",
      "Tested backup and recovery",
      "Costs reviewed after the move, not discovered later",
    ],
    technologies: ["AWS", "AWS DMS", "RDS", "Docker", "Terraform"],
    faqs: [
      {
        question: "How long does a migration take?",
        answer:
          "From a couple of weeks for a simple application to a few months for a larger estate. You get a timeline in the written scope after discovery.",
      },
    ],
    related: ["aws-cloud", "infrastructure-as-code", "cloud-cost-optimization"],
    featured: true,
  },
  {
    slug: "managed-devops",
    title: "Managed DevOps & Cloud Operations",
    category: "Managed Services",
    shortDescription:
      "A senior engineer on call for your infrastructure: maintenance, pipeline upkeep, backups and fast help when things break.",
    description:
      "For teams that do not want a full-time DevOps hire yet, a monthly retainer gives you ongoing infrastructure care, pipeline maintenance, backup and recovery checks, and a named engineer who already knows your setup.",
    seoTitle: "Managed DevOps & Cloud Support Retainer",
    seoDescription:
      "Monthly managed DevOps for AWS: infrastructure maintenance, CI/CD upkeep, backup and disaster recovery verification, and fast engineering support.",
    audience: [
      "Startups without a dedicated DevOps engineer",
      "Teams whose developers are doing ops on the side",
      "Companies that want a stable engineer after a project ends",
    ],
    signs: [
      "Infrastructure issues interrupt feature work",
      "Backups exist but have never been restored",
      "Dependencies, AMIs and clusters are quietly going out of date",
    ],
    capabilities: [
      "Ongoing Infrastructure Support & Maintenance",
      "Audit-Ready Cloud Configuration Baseline",
      "Backup & Disaster Recovery Verification",
      "CI/CD Pipeline Upgrades & Maintenance",
      "Monthly Cost and Security Review",
    ],
    deliverables: [
      "Agreed monthly hours and response expectations",
      "Regular patching and upgrade cycle",
      "Quarterly backup restore test",
      "Monthly summary of changes, incidents and costs",
    ],
    process: standardProcess(
      "We begin with an onboarding sprint to document and stabilize your environment, then move into the agreed monthly support rhythm."
    ),
    outcomes: [
      "Developers freed from ops interruptions",
      "Fewer surprises from outdated or unmonitored systems",
      "Verified, not assumed, backups",
      "A cheaper path than a full-time hire at an early stage",
    ],
    technologies: ["AWS", "Terraform", "GitHub Actions", "Docker", "Kubernetes", "CloudWatch"],
    faqs: [
      {
        question: "What response times do you offer?",
        answer:
          "Response expectations are agreed per retainer in writing, based on your needs and time zone overlap. We do not promise 24/7 coverage unless it is explicitly scoped.",
      },
    ],
    related: ["devops", "devsecops", "cloud-cost-optimization"],
    featured: true,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
