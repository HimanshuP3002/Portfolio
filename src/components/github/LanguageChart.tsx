
import { Code2 } from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
    GitHubLanguage,
} from "@/types/github";

interface LanguageChartProps {
    languages: GitHubLanguage[];
    repositoriesAnalyzed: number;
}

export default function LanguageChart({
    languages,
    repositoriesAnalyzed,
}: LanguageChartProps) {
    return (
        <BentoCard glow="violet" className="h-full">

            <div className="flex items-center gap-3">

                <Code2
                    size={24}
                    className="text-violet-400"
                />

                <h3 className="font-display text-xl font-semibold sm:text-2xl">
                    Language Ecosystem
                </h3>

            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
                Source-code distribution across{" "}
                {repositoriesAnalyzed} original public
                repositories.
            </p>

            {languages.length > 0 ? (
                <>

                    <div
                        aria-hidden="true"
                        className="mt-8 flex h-4 overflow-hidden rounded-full bg-background"
                    >

                        {languages.map((language) => (
                            <div
                                key={language.name}
                                style={{
                                    width: `${language.percentage}%`,
                                    backgroundColor: language.color,
                                }}
                            />
                        ))}

                    </div>

                    <div className="mt-8 space-y-5">

                        {languages.map((language) => (
                            <div key={language.name}>

                                <div className="mb-2 flex items-center justify-between gap-3">

                                    <div className="flex min-w-0 items-center gap-3">

                                        <span
                                            className="h-3 w-3 shrink-0 rounded-full"
                                            style={{
                                                backgroundColor: language.color,
                                            }}
                                        />

                                        <span className="truncate text-sm font-medium">
                                            {language.name}
                                        </span>

                                    </div>

                                    <span className="font-mono text-xs tabular-nums text-muted">
                                        {language.percentage.toFixed(1)}%
                                    </span>

                                </div>

                                <div
                                    aria-hidden="true"
                                    className="h-1.5 overflow-hidden rounded-full bg-white/5"
                                >

                                    <div
                                        className="h-full rounded-full"
                                        style={{
                                            width: `${language.percentage}%`,
                                            backgroundColor: language.color,
                                        }}
                                    />

                                </div>

                            </div>
                        ))}

                    </div>

                </>
            ) : (
                <p className="mt-8 text-sm text-muted">
                    No language statistics are available.
                </p>
            )}

            <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-muted">
                Calculated using GitHub-reported language
                bytes. These values represent repository
                composition, not proficiency levels.
            </p>

        </BentoCard>
    );
}
