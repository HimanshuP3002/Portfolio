
import {
    FolderGit2,
    Star,
    GitFork,
    CalendarDays,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
    GitHubDashboardData,
} from "@/types/github";

interface GitHubStatsProps {
    data: GitHubDashboardData;
}

export default function GitHubStats({
    data,
}: GitHubStatsProps) {
    const statistics = [
        {
            label: "Public Repositories",
            value: data.profile.publicRepositories,
            icon: FolderGit2,
            color: "#60A5FA",
            glow: "blue",
        },
        {
            label: "Repository Stars",
            value: data.statistics.stars,
            icon: Star,
            color: "#FBBF24",
            glow: "none",
        },
        {
            label: "Repository Forks",
            value: data.statistics.forks,
            icon: GitFork,
            color: "#A78BFA",
            glow: "violet",
        },
        {
            label: "Yearly Contributions",
            value: data.contributions.totalContributions,
            icon: CalendarDays,
            color: "#34D399",
            glow: "green",
        },
    ] as const;

    return (
        <div className="grid h-full grid-cols-2 gap-4">

            {statistics.map((stat, index) => {
                const Icon = stat.icon;

                return (
                    <BentoCard
                        key={stat.label}
                        glow={stat.glow}
                        delay={index * 0.05}
                        className="p-4 sm:p-6"
                    >

                        <div
                            className="flex h-11 w-11 items-center justify-center rounded-xl border"
                            style={{
                                color: stat.color,
                                backgroundColor: `${stat.color}12`,
                                borderColor: `${stat.color}25`,
                            }}
                        >

                            <Icon size={22} />

                        </div>

                        <p
                            className="mt-5 font-display text-3xl font-bold tabular-nums sm:text-4xl"
                            style={{ color: stat.color }}
                        >
                            {stat.value.toLocaleString("en-IN")}
                        </p>

                        <p className="mt-2 text-xs leading-relaxed text-muted">
                            {stat.label}
                        </p>

                    </BentoCard>
                );
            })}

        </div>
    );
}
