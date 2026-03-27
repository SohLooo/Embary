export type NavItem = {
  label: string;
  href: string;
};

export type ServiceItem = {
  title: string;
  summary: string;
  detail: string;
};

export type ProofItem = {
  label: string;
  value: string;
  note: string;
};

export type Principle = {
  title: string;
  summary: string;
};

export type ComparisonRow = {
  label: string;
  consultant: string;
  devShop: string;
  embary: string;
};

export type CaseStudySection = {
  title: string;
  body: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  sector: string;
  status: "Live" | "Pre-launch";
  role: string;
  metadata: {
    label: string;
    value: string;
  }[];
  heroImage: string;
  cardImage: string;
  liveUrl?: string;
  overview: string;
  contentSections: CaseStudySection[];
  relatedSlugs: string[];
};
