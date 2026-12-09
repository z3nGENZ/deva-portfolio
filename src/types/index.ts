export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  wide?: boolean;
}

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
  image: string;
  imageAlt: string;
  links: { label: string; href: string }[];
  gallery?: GalleryImage[];
}

export interface Experiment {
  id: string;
  index: string;
  title: string;
  description: string;
  tech: string;
}
