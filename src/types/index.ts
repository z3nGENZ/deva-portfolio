export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  caseStudy: {
    overview: string;
    focus: string[];
    philosophy: string;
  };
  tags: string[];
  cover: "grid" | "dots" | "rings" | "diag" | "scan";
  links: { label: string; href: string }[];
}

export interface Experiment {
  id: string;
  index: string;
  title: string;
  description: string;
  tech: string;
}
