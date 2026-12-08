
export const githubConfig = {
    username: "HimanshuP3002",

    profileUrl:
        "https://github.com/HimanshuP3002",

    apiUrl:
        "https://api.github.com/graphql",

    revalidate: 3600,

    recentRepositoryLimit: 6,

    languageLimit: 6,

    languageColors: {
        Python: "#3776AB",
        JavaScript: "#F7DF1E",
        TypeScript: "#3178C6",
        HTML: "#E34F26",
        CSS: "#663399",
        Java: "#B07219",
        "C++": "#F34B7D",
        "C#": "#178600",
        SQL: "#E38C00",
        Shell: "#89E051",
        Other: "#64748B",
    } as Record<string, string>,
} as const;
