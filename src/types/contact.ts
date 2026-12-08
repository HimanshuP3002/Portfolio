
export type OpportunityType =
    | "internship"
    | "freelance"
    | "employment"
    | "collaboration"
    | "general";

export type SocialPlatform =
    | "github"
    | "linkedin"
    | "email"
    | "upwork"
    | "fiverr"
    | "contra";

export interface SocialLink {
    id: SocialPlatform;
    name: string;
    description: string;
    url: string;
    color: string;
}

export interface ContactResponse {
    success: boolean;
    message: string;
}
