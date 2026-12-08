
import {
    FolderGit2,
    ArrowUpRight,
    Star,
    GitFork,
    Clock3,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
    GitHubRepository,
} from "@/types/github";

interface RepositoryCardProps {
    repository: GitHubRepository;
    index: number;
}

export default function RepositoryCard({
    repository,
    index,
}: RepositoryCardProps) {
    const updatedDate =
        new Intl.DateTimeFormat("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
        }).format(
            new Date(repository.updatedAt)
        );

    return (
        <BentoCard
            glow="blue"
            delay={index * 0.05}
            className="github-repository-card h-full p-5 sm:p-6"
        >

            <div className="flex h-full flex-col">

                <div className="flex items-center justify-between gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">

                        <FolderGit2 size={24} />

                    </div>

                    <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-muted">
                        Public
                    </span>

                </div>

                <h3 className="mt-6 break-words font-display text-lg font-semibold">

                    <a
                        href={repository.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-primary"
                    >
                        {repository.name}
                    </a>

                </h3>

                <p className="mb-6 mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                    {repository.description ??
                        "Explore the source code and development details on GitHub."}
                </p>

                <div className="mt-auto">

                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted">

                        {repository.primaryLanguage && (
                            <span className="flex items-center gap-2">

                                <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{
                                        backgroundColor:
                                            repository.primaryLanguage.color ??
                                            "#64748B",
                                    }}
                                />

                                {repository.primaryLanguage.name}

                            </span>
                        )}

                        <span className="flex items-center gap-1.5">

                            <Star size={14} />

                            {repository.stargazerCount}

                        </span>

                        <span className="flex items-center gap-1.5">

                            <GitFork size={14} />

                            {repository.forkCount}

                        </span>

                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">

                        <span className="flex items-center gap-2 text-[11px] text-muted">

                            <Clock3 size={14} />

                            Updated {updatedDate}

                        </span>

                        <a
                            href={repository.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${repository.name} on GitHub`}
                            className="rounded-lg border border-white/10 p-2 text-primary transition-colors hover:bg-primary/10"
                        >

                            <ArrowUpRight size={17} />

                        </a>

                    </div>

                </div>

            </div>

        </BentoCard>
    );
}
