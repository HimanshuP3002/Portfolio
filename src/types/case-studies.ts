
export interface ArchitectureNode {
    title: string;
    description: string;
    technologies: string[];
    color: string;
}

export interface ProjectScreenshot {
    src: string;
    alt: string;
    caption: string;
    available: boolean;
}

export interface CaseStudyChallenge {
    title: string;
    description: string;
}

export interface ProjectCaseStudyData {
    projectId: string;
    objective: string;
    architecture: ArchitectureNode[];
    workflow: string[];
    challenges: CaseStudyChallenge[];
    learningOutcomes: string[];
    futureImprovements: string[];
    screenshots: ProjectScreenshot[];
}
