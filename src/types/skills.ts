
export type SkillCategory =
    | "languages"
    | "frontend"
    | "backend"
    | "database"
    | "ai"
    | "tools";

export type SkillLevel =
    | "project"
    | "familiar"
    | "learning";

export interface Skill {
    id: string;
    name: string;
    category: SkillCategory;
    description: string;
    color: string;
    level: SkillLevel;
}

export interface SkillCategoryItem {
    id: SkillCategory | "all";
    label: string;
}
