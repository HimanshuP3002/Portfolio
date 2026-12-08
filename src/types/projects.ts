
export type ProjectCategory =
    | "ai"
    | "full-stack"
    | "web";

export type ProjectStatus =
    | "completed"
    | "in-development"
    | "prototype";

export type ProjectIcon =
    | "analytics"
    | "food"
    | "leaf"
    | "feedback"
    | "code";

export interface ProjectTechnology {
    id: string;
    name: string;
    color: string;
}

export interface Project {
    id: string;
    slug: string;
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    category: ProjectCategory;
    status: ProjectStatus;
    featured: boolean;
    color: string;
    icon: ProjectIcon;

    image: {
        src: string;
        alt: string;
        available: boolean;
    };

    technologies: ProjectTechnology[];
    features: string[];

    links: {
        github: string;
        demo?: string;
    };

    caseStudy: {
        available: boolean;
        overview: string;
        problem: string;
        solution: string;
    };
}

export interface ProjectCategoryItem {
    id: ProjectCategory | "all";
    label: string;
}

