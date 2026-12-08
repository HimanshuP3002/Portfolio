
import Image from "next/image";

import {
    ArrowUpRight,
    GitFork,
    Users,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
    GitHubProfileData,
} from "@/types/github";

interface GitHubProfileProps {
    profile: GitHubProfileData;
}

export default function GitHubProfile({
    profile,
}: GitHubProfileProps) {
    return (
        <BentoCard glow="blue" className="h-full">

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                    <GitFork
                        size={22}
                        className="text-primary"
                    />

                    <span className="font-mono text-xs uppercase tracking-widest text-muted">
                        Developer Profile
                    </span>

                </div>

                <span className="inline-flex items-center gap-2 text-xs text-emerald-400">

                    <span className="h-2 w-2 rounded-full bg-emerald-400" />

                    Connected

                </span>

            </div>

            <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">

                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[24px] border border-primary/30">

                    <Image
                        src={profile.avatarUrl}
                        alt={`${profile.login} GitHub profile`}
                        fill
                        sizes="96px"
                        className="object-cover"
                    />

                </div>

                <div className="min-w-0">

                    <h3 className="break-words font-display text-2xl font-bold sm:text-3xl">
                        {profile.name ?? profile.login}
                    </h3>

                    <p className="mt-2 break-all text-sm text-blue-400">
                        @{profile.login}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                        {profile.bio ??
                            "AI & Full Stack Developer"}
                    </p>

                </div>

            </div>

            <div className="mt-8 flex flex-wrap gap-5 border-t border-white/10 pt-6">

                <div className="flex items-center gap-2 text-sm">

                    <Users
                        size={17}
                        className="text-muted"
                    />

                    <strong>{profile.followers}</strong>

                    <span className="text-muted">
                        Followers
                    </span>

                </div>

                <div className="flex items-center gap-2 text-sm">

                    <strong>{profile.following}</strong>

                    <span className="text-muted">
                        Following
                    </span>

                </div>

            </div>

            <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/10 px-5 py-3 text-sm font-medium text-blue-300 transition-colors hover:bg-primary/20"
            >

                View GitHub Profile

                <ArrowUpRight size={17} />

            </a>

        </BentoCard>
    );
}
