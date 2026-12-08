
import {
    GitFork,
    ArrowUpRight,
    WifiOff,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import { githubConfig } from "@/config/github";

export default function GitHubFallback() {
    return (
        <BentoCard glow="blue">

            <div className="py-10 text-center">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] border border-primary/20 bg-primary/10 text-primary">

                    <GitFork size={38} />

                </div>

                <h3 className="mt-6 font-display text-3xl font-bold">
                    Explore My GitHub
                </h3>

                <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
                    Discover my public repositories,
                    software projects and development
                    journey directly on GitHub.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-muted">

                    <WifiOff size={15} />

                    Activity statistics temporarily unavailable

                </div>

                <div>

                    <a
                        href={githubConfig.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                    >

                        Visit GitHub Profile

                        <ArrowUpRight size={17} />

                    </a>

                </div>

            </div>

        </BentoCard>
    );
}
