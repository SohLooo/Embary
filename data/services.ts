import type { ComparisonRow, Principle, ProofItem, ServiceItem } from "@/types";

export const serviceItems: ServiceItem[] = [
  {
    title: "Technology Strategy",
    summary: "Set a clear product and delivery direction.",
    detail:
      "We help leadership teams define priorities, roadmap, and execution model."
  },
  {
    title: "Regulatory Navigation",
    summary: "Plan for compliance and approvals from day one.",
    detail:
      "We support teams in regulated and institution-facing environments."
  },
  {
    title: "Product and Software Delivery",
    summary: "Design, build, and launch with clear delivery ownership.",
    detail:
      "We turn strategy and constraints into a product teams can ship."
  },
  {
    title: "Long-term Partnership",
    summary: "Stay involved after launch.",
    detail:
      "We support post-launch stability, iteration, and long-term scale."
  }
];

export const proofItems: ProofItem[] = [
  {
    label: "End-to-end involvement",
    value: "Strategy to launch",
    note: "One partner from planning to go-live."
  },
  {
    label: "Institutional fit",
    value: "Enterprise-ready",
    note: "Designed for complex stakeholder environments."
  },
  {
    label: "Execution depth",
    value: "Advisory + delivery",
    note: "Business and product decisions stay connected."
  }
];

export const operatingPrinciples: Principle[] = [
  {
    title: "Stay close to implementation",
    summary: "Advice should be usable by delivery teams, not left in slides."
  },
  {
    title: "Design for decision-making",
    summary: "We keep decisions clear so teams can move faster."
  },
  {
    title: "Respect operating realities",
    summary: "Timelines, approvals, and internal constraints are part of the work."
  },
  {
    title: "Build for continuity",
    summary: "Each phase should make the next phase easier."
  }
];

export const comparisonRows: ComparisonRow[] = [
  {
    label: "What they usually deliver",
    consultant: "Recommendations, decks, and a handoff",
    devShop: "Screens, tickets, and feature delivery",
    embary: "Strategy connected to real product delivery"
  },
  {
    label: "How regulation is treated",
    consultant: "Handled as a policy workstream",
    devShop: "Addressed late, when blockers appear",
    embary: "Built into planning from the start"
  },
  {
    label: "Continuity after the first phase",
    consultant: "Often reduced after planning work ends",
    devShop: "Focused on implementation scope only",
    embary: "Stays involved from planning through scale"
  }
];
