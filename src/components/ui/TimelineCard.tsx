
"use client";

import { useState } from "react";

import {
    motion,
    AnimatePresence,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    GraduationCap,
    Code2,
    BrainCircuit,
    Trophy,
    Rocket,
    Target,
    ChevronDown,
    Check,
} from "lucide-react";

import { journeyStatuses } from "@/data/journey";
import type { JourneyMilestone } from "@/types/journey";
import { cn } from "@/lib/utils";

const milestoneIcons = {
    education: GraduationCap,
    code: Code2,
    ai: BrainCircuit,
    achievement: Trophy,
    rocket: Rocket,
    target: Target,
};

interface TimelineCardProps {
    milestone: JourneyMilestone;
    index: number;
    isLast: boolean;
}

export default function TimelineCard({
    milestone,
    index,
    isLast,
}: TimelineCardProps) {
    const [expanded, setExpanded] = useState(false);

    const reducedMotion = usePrefersReducedMotion();

    const Icon = milestoneIcons[milestone.icon];

    const status = journeyStatuses[milestone.status];

    const detailsId = `milestone-${milestone.id}`;

    return (
        <motion.div
            layout={!reducedMotion}
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: 20 }
            }
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.1,
            }}
            exit={{ opacity: 0 }}
            transition={{
                duration: reducedMotion ? 0 : 0.4,
                delay: reducedMotion
                    ? 0
                    : Math.min(index * 0.04, 0.2),
            }}
            className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-4 sm:grid-cols-[60px_minmax(0,1fr)] sm:gap-6"
        >

            {/* Timeline marker and connector */}

            <div className="relative flex justify-center">

                {!isLast && (
                    <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-1/2 top-14 w-px -translate-x-1/2"
                        style={{
                            background: `linear-gradient(
                ${milestone.color}70,
                rgba(148,163,184,0.15)
              )`,
                        }}
                    />
                )}

                <div
                    className="relative z-10 mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-background sm:h-14 sm:w-14"
                    style={{
                        color: milestone.color,
                        borderColor: `${milestone.color}50`,
                        boxShadow: `0 0 25px ${milestone.color}15`,
                    }}
                >
                    <Icon
                        size={23}
                        strokeWidth={1.6}
                    />
                </div>

            </div>

            {/* Milestone card */}

            <article
                className="timeline-card relative mb-6 min-w-0 overflow-hidden rounded-[24px] border border-white/[0.08] bg-surface/70 p-5 sm:p-7"
                style={{
                    borderLeftColor: `${milestone.color}65`,
                }}
            >

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-10 blur-[70px]"
                    style={{
                        backgroundColor: milestone.color,
                    }}
                />

                {/* Period and status */}

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                    <span
                        className="font-mono text-[10px] uppercase tracking-widest"
                        style={{ color: milestone.color }}
                    >
                        {milestone.period}
                    </span>

                    <span
                        className={cn(
                            "inline-flex items-center gap-2 text-xs",
                            status.className
                        )}
                    >

                        <span className="h-1.5 w-1.5 rounded-full bg-current" />

                        {status.label}

                    </span>

                </div>

                <h3 className="font-display text-xl font-semibold sm:text-2xl">
                    {milestone.title}
                </h3>

                <p
                    className="mt-2 text-sm font-medium"
                    style={{ color: milestone.color }}
                >
                    {milestone.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                    {milestone.description}
                </p>

                {/* Technologies */}

                {milestone.technologies && (
                    <div className="mt-5 flex flex-wrap gap-2">

                        {milestone.technologies.map(
                            (technology) => (
                                <span
                                    key={technology}
                                    className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-xs text-muted"
                                >
                                    {technology}
                                </span>
                            )
                        )}

                    </div>
                )}

                {/* Expandable milestone details */}

                <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={detailsId}
                    onClick={() => setExpanded(!expanded)}
                    className="mt-6 flex w-full items-center justify-between gap-3 border-t border-white/10 pt-4 text-left text-sm font-medium transition-colors hover:text-primary"
                >

                    {expanded
                        ? "Hide details"
                        : "Explore milestone"}

                    <ChevronDown
                        size={17}
                        className={cn(
                            "shrink-0 transition-transform",
                            expanded && "rotate-180"
                        )}
                    />

                </button>

                <div id={detailsId}>

                    <AnimatePresence initial={false}>

                        {expanded && (
                            <motion.div
                                initial={
                                    reducedMotion
                                        ? false
                                        : { height: 0, opacity: 0 }
                                }
                                animate={{
                                    height: "auto",
                                    opacity: 1,
                                }}
                                exit={{
                                    height: 0,
                                    opacity: 0,
                                }}
                                transition={{
                                    duration: reducedMotion ? 0 : 0.25,
                                }}
                                className="overflow-hidden"
                            >

                                <div className="space-y-3 pt-5">

                                    {milestone.highlights.map(
                                        (highlight) => (
                                            <div
                                                key={highlight}
                                                className="flex items-start gap-3"
                                            >

                                                <Check
                                                    size={16}
                                                    className="mt-0.5 shrink-0"
                                                    style={{
                                                        color: milestone.color,
                                                    }}
                                                />

                                                <p className="text-sm leading-relaxed text-muted">
                                                    {highlight}
                                                </p>

                                            </div>
                                        )
                                    )}

                                </div>

                            </motion.div>
                        )}

                    </AnimatePresence>

                </div>

            </article>
        </motion.div>
    );
}
