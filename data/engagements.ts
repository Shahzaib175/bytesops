export interface Engagement {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  bestFor: string;
  includes: string[];
  duration: string;
  pricing: string;
}

export const engagements: Engagement[] = [
  {
    slug: "cost-risk-review",
    name: "AWS Cost & Risk Review",
    tag: "Best starting point",
    summary:
      "A short, fixed-scope review of your AWS account covering wasted spend, security gaps and reliability risks.",
    bestFor: "Teams who want quick, concrete wins and a clear picture before committing to bigger work.",
    includes: [
      "Read-only review of billing, resources and IAM",
      "Prioritized findings ranked by effort and impact",
      "Written report and walkthrough call",
      "Optional: we implement the fixes you approve",
    ],
    duration: "Typically about a week",
    pricing: "Fixed fee, quoted after a free scoping call",
  },
  {
    slug: "fixed-scope-project",
    name: "Fixed-Scope Project",
    tag: "Most common",
    summary:
      "A defined project with agreed deliverables and timeline, such as CI/CD pipelines, Terraform, DevSecOps gates, EKS or a migration.",
    bestFor: "Teams who know what they need built and want certainty on cost and delivery.",
    includes: [
      "Written scope, milestones and acceptance criteria",
      "Work delivered through your repositories for review",
      "Documentation and team handover",
      "Covered by the 15-Day Satisfaction Commitment",
    ],
    duration: "Typically 2 to 8 weeks, depending on scope",
    pricing: "Fixed price per project, quoted after discovery",
  },
  {
    slug: "managed-retainer",
    name: "Managed DevOps Retainer",
    tag: "Ongoing support",
    summary:
      "A monthly engagement with agreed hours and response expectations for infrastructure care, pipeline upkeep and fast help.",
    bestFor: "Startups and teams without a full-time DevOps engineer.",
    includes: [
      "Agreed monthly hours with a named engineer",
      "Maintenance, patching and upgrades",
      "Backup restore testing and monthly review",
      "Priority help when something breaks",
    ],
    duration: "Rolling monthly, cancel with notice",
    pricing: "Monthly fee based on hours and response level",
  },
  {
    slug: "staff-augmentation",
    name: "Dedicated Engineer (Day or Hourly)",
    tag: "Flexible",
    summary:
      "A senior cloud engineer working inside your team, on your tickets, for a defined number of days or hours.",
    bestFor: "Teams with a clear backlog and a short-term capacity gap.",
    includes: [
      "Embedded in your tools, standups and workflow",
      "Flexible hours that overlap with your time zone",
      "Weekly summary of work completed",
    ],
    duration: "Flexible",
    pricing: "Day or hourly rate, shared after a short call",
  },
];
