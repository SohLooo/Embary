import type { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "energywallet",
    title: "Energywallet",
    summary: "A live energy product shaped from strategy through delivery.",
    description:
      "Embary helped move Energywallet from product direction into launch-ready execution.",
    sector: "Energy Access",
    status: "Live",
    role: "Product strategy, regulatory-aware delivery planning, UX direction, software execution support",
    metadata: [
      { label: "Client context", value: "Energy and infrastructure" },
      { label: "Embary role", value: "Advisory through product execution" },
      { label: "Status", value: "Live product" }
    ],
    heroImage: "/images/case-studies/energywallet-hero.svg",
    cardImage: "/images/case-studies/energywallet-card.svg",
    liveUrl: "",
    overview:
      "Energywallet is a live example of Embary's strategy-to-delivery model.",
    contentSections: [
      {
        title: "Overview",
        body: [
          "The work required more than interface design or engineering throughput. The product needed a delivery path that could align operational goals, service realities, and product scope without losing momentum.",
          "Embary worked across framing, product direction, and implementation support so the platform could move forward with a more coherent structure."
        ]
      },
      {
        title: "Challenge",
        body: [
          "Energy products often sit inside layered operational environments, where customer experience, internal workflows, and compliance considerations affect what can be launched and how it should be managed.",
          "A fragmented team model would have increased decision lag and produced rework between strategy, design, and engineering."
        ]
      },
      {
        title: "Approach",
        body: [
          "Embary connected the advisory and execution sides of the programme. We clarified priorities, translated constraints into product requirements, and helped maintain continuity across decisions that usually live in separate workstreams.",
          "This allowed the client team to move from direction-setting into implementation with less ambiguity."
        ]
      },
      {
        title: "Solution",
        body: [
          "The result was a product experience structured for operational clarity, with a cleaner foundation for launch and ongoing iteration.",
          "The emphasis stayed on fit-for-context execution rather than feature volume."
        ]
      },
      {
        title: "Outcome",
        body: [
          "Energywallet is presented as a live product, demonstrating Embary's ability to stay engaged beyond strategy and support delivery through to a public-facing outcome.",
          "Where public metrics are not yet confirmed, the value is best described as delivery continuity, implementation clarity, and launch readiness."
        ]
      }
    ],
    relatedSlugs: ["messagebench"]
  },
  {
    slug: "messagebench",
    title: "Messagebench",
    summary: "A pre-launch messaging product in active development.",
    description:
      "Embary is helping shape product direction, UX, and launch planning for Messagebench.",
    sector: "Communications Infrastructure",
    status: "Pre-launch",
    role: "Product strategy, service design, UX direction, launch planning",
    metadata: [
      { label: "Client context", value: "Messaging and communications" },
      { label: "Embary role", value: "Strategy, design, and delivery shaping" },
      { label: "Status", value: "Pre-launch" }
    ],
    heroImage: "/images/case-studies/messagebench-hero.svg",
    cardImage: "/images/case-studies/messagebench-card.svg",
    overview:
      "Messagebench is pre-launch, so this case study focuses on product direction and readiness work.",
    contentSections: [
      {
        title: "Overview",
        body: [
          "The product is being shaped for teams that need more dependable messaging workflows, clearer operational control, and a stronger basis for future launch decisions.",
          "Embary's role is to connect the product concept with a grounded execution path."
        ]
      },
      {
        title: "Problem space",
        body: [
          "Pre-launch products often struggle when strategy, UX, and technical planning mature at different speeds. That misalignment creates avoidable risk before the first release.",
          "Messagebench required a clearer framework for product priorities, experience decisions, and launch sequencing."
        ]
      },
      {
        title: "Embary's contribution",
        body: [
          "Embary has been helping define the product narrative, structure the user experience, and shape delivery decisions so the platform can progress with stronger internal coherence.",
          "The work focuses on making the next launch step credible rather than overstating what is already complete."
        ]
      },
      {
        title: "Design direction",
        body: [
          "The product direction emphasises clarity, manageability, and operational trust. This includes the experience architecture, interaction priorities, and system-level thinking needed before launch.",
          "The goal is to create a strong basis for release, adoption, and future iteration."
        ]
      },
      {
        title: "Launch status",
        body: [
          "Messagebench is pre-launch. Public launch timing, adoption results, and performance metrics are not yet being claimed.",
          "This case study therefore highlights Embary's work in shaping the product and preparing it for a disciplined release path."
        ]
      }
    ],
    relatedSlugs: ["energywallet"]
  }
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
