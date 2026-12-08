
export interface GitHubProfileData {
    login: string;
    name: string | null;
    avatarUrl: string;
    bio: string | null;
    url: string;
    followers: number;
    following: number;
    publicRepositories: number;
}

export interface GitHubRepository {
    id: string;
    name: string;
    description: string | null;
    url: string;
    homepageUrl: string | null;
    stargazerCount: number;
    forkCount: number;
    updatedAt: string;

    primaryLanguage: {
        name: string;
        color: string | null;
    } | null;
}

export interface GitHubContributionDay {
    date: string;
    contributionCount: number;

    contributionLevel:
    | "NONE"
    | "FIRST_QUARTILE"
    | "SECOND_QUARTILE"
    | "THIRD_QUARTILE"
    | "FOURTH_QUARTILE";
}

export interface GitHubContributionWeek {
    contributionDays: GitHubContributionDay[];
}

export interface GitHubContributionCalendar {
    totalContributions: number;
    weeks: GitHubContributionWeek[];
}

export interface GitHubLanguage {
    name: string;
    color: string;
    bytes: number;
    percentage: number;
}

export interface GitHubDashboardData {
    profile: GitHubProfileData;

    statistics: {
        stars: number;
        forks: number;
        repositoriesAnalyzed: number;
    };

    contributions: GitHubContributionCalendar;

    languages: GitHubLanguage[];

    repositories: GitHubRepository[];

    fetchedAt: string;
}
