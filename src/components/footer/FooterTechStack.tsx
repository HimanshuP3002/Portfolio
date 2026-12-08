
import {
    Box,
    Zap,
} from "lucide-react";

import TechnologyIcon from "@/components/ui/TechnologyIcon";

import { footerTechnologies } from "@/config/footer";

export default function FooterTechStack() {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">

            <p className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-muted">
                Built With
            </p>

            <div className="flex flex-wrap items-center gap-2">

                {footerTechnologies.map((tech) => (
                    <a
                        key={tech.id}
                        href={tech.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-tech inline-flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.025] px-3 py-2 text-xs text-muted transition-colors hover:border-white/20 hover:text-foreground"
                    >

                        {tech.id === "threejs" ? (
                            <Box
                                size={15}
                                style={{ color: tech.color }}
                                aria-hidden="true"
                            />
                        ) : tech.id === "motion" ? (
                            <Zap
                                size={15}
                                style={{ color: tech.color }}
                                aria-hidden="true"
                            />
                        ) : (
                            <TechnologyIcon
                                id={tech.id}
                                color={tech.color}
                                className="h-4 w-4"
                            />
                        )}

                        {tech.name}

                    </a>
                ))}

            </div>

        </div>
    );
}
