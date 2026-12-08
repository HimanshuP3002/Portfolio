
import "server-only";

import { githubConfig } from "@/config/github";

import type {
    GitHubDashboardData,
    GitHubRepository,
    GitHubContributionCalendar,
    GitHubLanguage,
} from "@/types/github";

interface RepositoryNode extends GitHubRepository {
    isFork: boolean;

    languages: {
        edges: {
            size: number;

            node: {
                name: string;
                color: string | null;
            };
        }[];
    };
}

interface RepositoryConnection {
    totalCount: number;
    nodes: RepositoryNode[];

    pageInfo: {
        hasNextPage: boolean;
        endCursor: string | null;
    };
}

interface GitHubUserResponse {
    login: string;
    name: string | null;
    avatarUrl: string;
    bio: string | null;
    url: string;

    followers: {
        totalCount: number;
    };

    following: {
        totalCount: number;
    };

    repositories: RepositoryConnection;

    contributionsCollection: {
        contributionCalendar: GitHubContributionCalendar;
    };
}

const repositoryFields = `
  totalCount

  pageInfo {
    hasNextPage
    endCursor
  }

  nodes {
    id
    name
    description
    url
    homepageUrl
    stargazerCount
    forkCount
    updatedAt
    isFork

    primaryLanguage {
      name
      color
    }

    languages(first: 20) {
      edges {
        size

        node {
          name
          color
        }
      }
    }
  }
`;

const profileQuery = `
  query PortfolioProfile($username: String!) {
    user(login: $username) {
      login
      name
      avatarUrl
      bio
      url

      followers {
        totalCount
      }

      following {
        totalCount
      }

      repositories(
        first: 50
        privacy: PUBLIC
        ownerAffiliations: OWNER
        orderBy: {
          field: UPDATED_AT
          direction: DESC
        }
      ) {
        ${repositoryFields}
      }

      contributionsCollection {
        contributionCalendar {
          totalContributions

          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

const repositoriesQuery = `
  query PortfolioRepositories(
    $username: String!
    $cursor: String!
  ) {
    user(login: $username) {
      repositories(
        first: 50
        after: $cursor
        privacy: PUBLIC
        ownerAffiliations: OWNER
        orderBy: {
          field: UPDATED_AT
          direction: DESC
        }
      ) {
        ${repositoryFields}
      }
    }
  }
`;

async function githubRequest<T>(
    query: string,
    variables: Record<string, string>
): Promise<T> {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
        throw new Error(
            "GitHub API token is not configured."
        );
    }

    const response = await fetch(
        githubConfig.apiUrl,
        {
            method: "POST",

            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                Accept: "application/json",
            },

            body: JSON.stringify({
                query,
                variables,
            }),

            next: {
                revalidate: githubConfig.revalidate,
            },

            signal: AbortSignal.timeout(12000),
        }
    );

    if (!response.ok) {
        throw new Error(
            `GitHub API request failed: ${response.status}`
        );
    }

    const result = (await response.json()) as {
        data?: T;

        errors?: {
            message: string;
        }[];
    };

    if (result.errors?.length || !result.data) {
        throw new Error(
            result.errors?.[0]?.message ??
            "GitHub returned no data."
        );
    }

    return result.data;
}

function calculateLanguages(
    repositories: RepositoryNode[]
): GitHubLanguage[] {
    const languageMap = new Map<
        string,
        {
            bytes: number;
            color: string;
        }
    >();

    for (const repository of repositories) {
        // Exclude forked repositories from
        // personal language analytics.
        if (repository.isFork) continue;

        for (const edge of repository.languages.edges) {
            const name = edge.node.name;

            const existing = languageMap.get(name);

            languageMap.set(name, {
                bytes: (existing?.bytes ?? 0) + edge.size,

                color:
                    edge.node.color ??
                    githubConfig.languageColors[name] ??
                    "#64748B",
            });
        }
    }

    const totalBytes = Array.from(
        languageMap.values()
    ).reduce(
        (total, language) => total + language.bytes,
        0
    );

    if (totalBytes === 0) return [];

    const languages = Array.from(
        languageMap.entries()
    )
        .map(([name, language]) => ({
            name,
            ...language,

            percentage:
                (language.bytes / totalBytes) * 100,
        }))
        .sort((a, b) => b.bytes - a.bytes);

    const mainLanguages = languages.slice(
        0,
        githubConfig.languageLimit
    );

    const remainingLanguages = languages.slice(
        githubConfig.languageLimit
    );

    if (remainingLanguages.length > 0) {
        const remainingBytes =
            remainingLanguages.reduce(
                (total, language) =>
                    total + language.bytes,
                0
            );

        mainLanguages.push({
            name: "Other",
            color: "#64748B",
            bytes: remainingBytes,
            percentage:
                (remainingBytes / totalBytes) * 100,
        });
    }

    return mainLanguages;
}

export async function getGitHubDashboard():
    Promise<GitHubDashboardData> {
    const username =
        process.env.GITHUB_USERNAME ??
        githubConfig.username;

    const result = await githubRequest<{
        user: GitHubUserResponse | null;
    }>(profileQuery, { username });

    const user = result.user;

    if (!user) {
        throw new Error("GitHub user not found.");
    }

    const repositories = [
        ...user.repositories.nodes,
    ];

    let pageInfo = user.repositories.pageInfo;

    while (
        pageInfo.hasNextPage &&
        pageInfo.endCursor
    ) {
        const nextPage = await githubRequest<{
            user: {
                repositories: RepositoryConnection;
            };
        }>(repositoriesQuery, {
            username,
            cursor: pageInfo.endCursor,
        });

        repositories.push(
            ...nextPage.user.repositories.nodes
        );

        pageInfo =
            nextPage.user.repositories.pageInfo;
    }

    const originalRepositories =
        repositories.filter(
            (repository) => !repository.isFork
        );

    return {
        profile: {
            login: user.login,
            name: user.name,
            avatarUrl: user.avatarUrl,
            bio: user.bio,
            url: user.url,
            followers: user.followers.totalCount,
            following: user.following.totalCount,

            publicRepositories:
                user.repositories.totalCount,
        },

        statistics: {
            stars: repositories.reduce(
                (total, repository) =>
                    total + repository.stargazerCount,
                0
            ),

            forks: repositories.reduce(
                (total, repository) =>
                    total + repository.forkCount,
                0
            ),

            repositoriesAnalyzed:
                originalRepositories.length,
        },

        contributions:
            user.contributionsCollection
                .contributionCalendar,

        languages:
            calculateLanguages(repositories),

        repositories: originalRepositories
            .slice(
                0,
                githubConfig.recentRepositoryLimit
            )
            .map((repository) => ({
                id: repository.id,
                name: repository.name,
                description: repository.description,
                url: repository.url,
                homepageUrl: repository.homepageUrl,
                stargazerCount: repository.stargazerCount,
                forkCount: repository.forkCount,
                updatedAt: repository.updatedAt,
                primaryLanguage:
                    repository.primaryLanguage,
            })),

        fetchedAt: new Date().toISOString(),
    };
}
