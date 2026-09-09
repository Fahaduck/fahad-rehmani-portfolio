export type ProjectCategory = "all" | "saas" | "ecommerce" | "landing";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  image: string;
  year: string;
  demoUrl: string;
  githubUrl: string;
  role: string;
  deliverables: string[];
  techStack: string[];
  metrics: {
    label: string;
    value: string;
    description: string;
  }[];
  featured: boolean;
}

export interface TechItem {
  name: string;
  category: "Frontend" | "Backend" | "Cloud & DevOps" | "Architecture";
  iconName: string;
  level: string;
  description: string;
}

