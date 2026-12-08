
"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { ArrowUpRight } from "lucide-react";

import TechnologyIcon from "@/components/ui/TechnologyIcon";
import { skillLevels } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { Skill } from "@/types/skills";

interface SkillCardProps {
    skill: Skill;
    selected?: boolean;
    onSelect: () => void;
}

export default function SkillCard({
    skill,
    selected = false,
    onSelect,
}: SkillCardProps) {
    const reducedMotion = usePrefersReducedMotion();
    const level = skillLevels[skill.level];

    return (
        <motion.button
            type="button"
            layout={!reducedMotion}
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
                reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96 }
            }
            whileHover={
                reducedMotion ? undefined : { y: -5 }
            }
            transition={{
                duration: reducedMotion ? 0 : 0.25,
            }}
            onClick={onSelect}
            aria-pressed={selected}
            className={cn(
                "group relative isolate min-w-0",
                "overflow-hidden rounded-2xl border",
                "bg-surface/70 p-5 text-left",
                "transition-colors duration-300",
                "hover:bg-surface-elevated/80",
                selected
                    ? "border-primary/60"
                    : "border-white/[0.08] hover:border-primary/30"
            )}
        >
            {/* Ambient technology lighting */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 -z-10 h-32 w-32 rounded-full opacity-0 blur-[55px] transition-opacity duration-500 group-hover:opacity-20"
                style={{ backgroundColor: skill.color }}
            />

            {/* Technology icon */}

            <div className="flex items-start justify-between gap-3">

                <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 motion-safe:group-hover:scale-110"
                    style={{
                        backgroundColor: `${skill.color}12`,
                        borderColor: `${skill.color}25`,
                    }}
                >
                    <TechnologyIcon
                        id={skill.id}
                        color={skill.color}
                    />
                </div>

                <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-muted transition-colors group-hover:text-primary"
                />

            </div>

            {/* Technology information */}

            <h3 className="mt-5 break-words font-display text-base font-semibold sm:text-lg">
                {skill.name}
            </h3>

            <p className="mt-2 min-h-12 text-xs leading-relaxed text-muted">
                {skill.description}
            </p>

            {/* Familiarity level */}

            <div className="mt-5 flex items-center gap-2">

                <span
                    className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full bg-current",
                        level.className
                    )}
                />

                <span
                    className={cn(
                        "text-[11px] font-medium",
                        level.className
                    )}
                >
                    {level.label}
                </span>

            </div>
        </motion.button>
    );
}
