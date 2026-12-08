
export type ServiceIcon =
    | "brain"
    | "layers"
    | "server"
    | "database"
    | "workflow"
    | "cloud";

export interface Service {
    id: string;
    number: string;
    title: string;
    category: string;
    description: string;
    icon: ServiceIcon;
    color: string;
    features: string[];
    technologies: string[];
}

export interface DevelopmentStep {
    number: string;
    title: string;
    description: string;
}
