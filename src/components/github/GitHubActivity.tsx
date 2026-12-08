
import {
    ArrowUpRight,
    FolderGit2,
    GitFork,
    RefreshCw,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";

import GitHubProfile from "@/components/github/GitHubProfile";
import GitHubStats from "@/components/github/GitHubStats";
import ContributionGraph from "@/components/github/ContributionGraph";
import LanguageChart from "@/components/github/LanguageChart";
import RepositoryCard from "@/components/github/RepositoryCard";
import GitHubFallback from "@/components/github/GitHubFallback";

import { getGitHubDashboard } from "@/lib/github";
import { githubConfig } from "@/config/github";

import type {
    GitHubDashboardData,
} from "@/types/github";

export default async function GitHubActivity() {
    let data: GitHubDashboardData | null = null;

    try {
        data = await getGitHubDashboard();
    } catch (error) {
        console.error(
            "[GitHub Activity]",
            error instanceof Error
                ? error.message
                : "Unable to retrieve GitHub data."
        );
    }

    return (
        <section
            id="github"
            aria-labelledby="github-heading"
            className="section-padding relative isolate overflow-hidden border-t border-white/5"
        >

            {/* Ambient background */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[150px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-emerald-500/5 blur-[150px]"
            />

            <div className="container-custom">

                <SectionHeading
                    headingId="github-heading"
                    label="07 / OPEN SOURCE"
                    title="Beyond the"
                    highlight="Repository."
                    description="Exploring ideas, building projects and growing through code. A closer look at my GitHub development activity."
                />

                {data ? (
                    <>

                        {/* Data connection indicator */}

                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-xs text-emerald-400">

                                <span className="h-2 w-2 rounded-full bg-emerald-400" />

                                Connected to GitHub

                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted">

                                <RefreshCw size={14} />

                                Periodically refreshed

                            </div>

                        </div>

                        {/* Profile and statistics */}

                        <div className="grid gap-5 lg:grid-cols-2">

                            <GitHubProfile
                                profile={data.profile}
                            />

                            <GitHubStats data={data} />

                        </div>

                        {/* Contribution calendar */}

                        <div className="mt-5">

                            <ContributionGraph
                                calendar={data.contributions}
                            />

                        </div>

                        {/* Languages and developer identity */}

                        <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_1fr]">

                            <LanguageChart
                                languages={data.languages}
                                repositoriesAnalyzed={
                                    data.statistics.repositoriesAnalyzed
                                }
                            />

                            <div className="relative isolate flex flex-col justify-center overflow-hidden rounded-[24px] border border-white/10 bg-surface/70 p-8 sm:p-10">

                                <div
                                    aria-hidden="true"
                                    className="grid-background absolute inset-0 -z-10 opacity-30"
                                />

                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">

                                    <GitFork size={32} />

                                </div>

                                <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                                    Development Philosophy
                                </p>

                                <h3 className="mt-4 font-display text-3xl font-bold">

                                    Build.

                                    <span className="gradient-text">
                                        {" "}Learn. Repeat.
                                    </span>

                                </h3>

                                <p className="mt-5 text-sm leading-relaxed text-muted">
                                    GitHub is where I experiment with
                                    new ideas, improve my development
                                    skills and turn concepts into
                                    practical software projects.
                                </p>

                                <a
                                    href={data.profile.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary"
                                >

                                    Explore My GitHub

                                    <ArrowUpRight size={17} />

                                </a>

                            </div>

                        </div>

                        {/* Recent repositories */}

                        <div className="mb-8 mt-16 flex flex-wrap items-center justify-between gap-5">

                            <div className="flex items-center gap-4">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">

                                    <FolderGit2 size={24} />

                                </div>

                                <div>

                                    <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                                        Recently Updated Repositories
                                    </h3>

                                    <p className="mt-2 text-sm text-muted">
                                        Original public repositories,
                                        ordered by last update.
                                    </p>

                                </div>

                            </div>

                            <a
                                href={`${data.profile.url}?tab=repositories`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-medium text-primary"
                            >

                                View All Repositories

                                <ArrowUpRight size={17} />

                            </a>

                        </div>

                        {data.repositories.length > 0 ? (
                            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

                                {data.repositories.map(
                                    (repository, index) => (
                                        <RepositoryCard
                                            key={repository.id}
                                            repository={repository}
                                            index={index}
                                        />
                                    )
                                )}

                            </div>
                        ) : (
                            <p className="text-sm text-muted">
                                No original public repositories
                                are currently available.
                            </p>
                        )}

                        <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-widest text-muted">
                            Powered by the GitHub GraphQL API
                        </p>

                    </>
                ) : (
                    <GitHubFallback />
                )}

                <div className="mt-10 text-center">

                    <a
                        href={githubConfig.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium transition-colors hover:border-primary/30 hover:bg-primary/10"
                    >

                        <GitFork size={18} />

                        Follow My Development Journey

                        <ArrowUpRight size={17} />

                    </a>

                </div>

            </div>

        </section>
    );
}
