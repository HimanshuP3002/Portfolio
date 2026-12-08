
export type JourneyCategory =
    | "education"
    | "development"
    | "achievement"
    | "future";

export type JourneyStatus =
    | "completed"
    | "current"
    | "planned";

export type JourneyIcon =
    | "education"
    | "code"
    | "ai"
    | "achievement"
    | "rocket"
    | "target";

export interface JourneyMilestone {
    id: string;
    title: string;
    subtitle: string;
    period: string;
    category: JourneyCategory;
    status: JourneyStatus;
    icon: JourneyIcon;
    color: string;
    description: string;
    highlights: string[];
    technologies?: string[];
}

export interface JourneyCategoryItem {
    id: JourneyCategory | "all";
    label: string;
}
