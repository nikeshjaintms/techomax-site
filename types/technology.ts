export interface TechnologyItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon?: string;
  badge?: string;
}

export interface TechnologyCategory {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  technologies: TechnologyItem[];
}
