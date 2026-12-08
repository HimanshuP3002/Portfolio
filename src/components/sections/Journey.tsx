
"use client";

import { useState } from "react";

import {
    motion,
    AnimatePresence,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    Target,
    Compass,
    Sparkles,
    ArrowUpRight,
    BriefcaseBusiness,
    GitBranch,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import EducationCard from "@/components/ui/EducationCard";
import TimelineCard from "@/components/ui/TimelineCard";

import {
    journeyCategories,
    journeyMilestones,
    careerFocus,
} from "@/data/journey";

import type { JourneyCategory } from "@/types/journey";

import { cn } from "@/lib/utils";

export default function Journey() {
    const reducedMotion = usePrefersReducedMotion();

    const [category, setCategory] =
        useState<JourneyCategory | "all">("all");

    const filteredMilestones =
        journeyMilestones.filter(
            (milestone) =>
                category === "all" ||
                milestone.category === category
        );

    return (
        <section
            id="journey"
            aria-labelledby="journey-heading"
            className="section-padding relative isolate overflow-hidden border-t border-white/5"
        >

            {/* Ambient background */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[150px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-secondary/5 blur-[150px]"
            />

            <div className="container-custom">

                {/* Section heading */}

                <SectionHeading
                    headingId="journey-heading"
                    label="05 / MY JOURNEY"
                    title="The Journey"
                    highlight="So Far."
                    description="Learning continuously. Building consistently. Growing with purpose."
                />

                {/* Academic profile */}

                <EducationCard />

                {/* Timeline heading */}

                <div className="mb-8 mt-16 flex items-center gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">

                        <GitBranch size={24} />

                    </div>

                    <div>

                        <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                            My Development Journey
                        </h3>

                        <p className="mt-2 text-sm text-muted">
                            Academic milestones, technical growth
                            and future ambitions.
                        </p>

                    </div>

                </div>

                {/* Interactive filters */}

                <div className="mb-10 rounded-2xl border border-white/[0.08] bg-surface/50 p-4 sm:p-5">

                    <div
                        role="group"
                        aria-label="Filter career milestones"
                        className="flex flex-wrap gap-2"
                    >

                        {journeyCategories.map((item) => {
                            const active = category === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() =>
                                        setCategory(item.id)
                                    }
                                    className={cn(
                                        "relative isolate rounded-xl px-4 py-3 text-xs font-medium transition-colors sm:text-sm",
                                        active
                                            ? "text-white"
                                            : "text-muted hover:bg-white/5 hover:text-foreground"
                                    )}
                                >

                                    {active && (
                                        <motion.span
                                            layoutId={
                                                reducedMotion
                                                    ? undefined
                                                    : "active-journey-category"
                                            }
                                            className="absolute inset-0 -z-10 rounded-xl border border-primary/40 bg-primary/20"
                                            transition={{
                                                duration: reducedMotion
                                                    ? 0
                                                    : 0.25,
                                            }}
                                        />
                                    )}

                                    {item.label}

                                </button>
                            );
                        })}

                    </div>

                    <p
                        aria-live="polite"
                        className="mt-5 font-mono text-xs text-muted"
                    >
                        SHOWING {filteredMilestones.length} /{" "}
                        {journeyMilestones.length} MILESTONES
                    </p>

                </div>

                {/* Career timeline */}

                <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_320px]">

                    <div className="min-w-0">

                        <AnimatePresence initial={false}>

                            {filteredMilestones.map(
                                (milestone, index) => (
                                    <TimelineCard
                                        key={milestone.id}
                                        milestone={milestone}
                                        index={index}
                                        isLast={
                                            index ===
                                            filteredMilestones.length - 1
                                        }
                                    />
                                )
                            )}

                        </AnimatePresence>

                    </div>

                    {/* Career focus sidebar */}

                    <aside className="space-y-5">

                        <BentoCard
                            glow="cyan"
                            className="p-5 sm:p-6"
                        >

                            <Compass
                                size={28}
                                className="mb-5 text-accent"
                            />

                            <h3 className="font-display text-xl font-semibold">
                                Current Focus
                            </h3>

                            <div className="mt-5 space-y-4">

                                {careerFocus.current.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-3"
                                    >

                                        <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />

                                        <p className="text-sm text-muted">
                                            {item}
                                        </p>

                                    </div>
                                ))}

                            </div>

                        </BentoCard>

                        <BentoCard
                            glow="violet"
                            className="p-5 sm:p-6"
                        >

                            <Target
                                size={28}
                                className="mb-5 text-violet-400"
                            />

                            <h3 className="font-display text-xl font-semibold">
                                Career Vision
                            </h3>

                            <p className="mt-4 text-sm leading-relaxed text-muted">
                                {careerFocus.vision}
                            </p>

                        </BentoCard>

                        <BentoCard
                            glow="green"
                            className="p-5 sm:p-6"
                        >

                            <BriefcaseBusiness
                                size={28}
                                className="mb-5 text-emerald-400"
                            />

                            <h3 className="font-display text-xl font-semibold">
                                Open to Opportunities
                            </h3>

                            <div className="mt-5 flex flex-wrap gap-2">

                                {careerFocus.opportunities.map(
                                    (item) => (
                                        <span
                                            key={item}
                                            className="rounded-lg border border-emerald-500/15 bg-emerald-500/5 px-3 py-2 text-xs text-emerald-300"
                                        >
                                            {item}
                                        </span>
                                    )
                                )}

                            </div>

                            <a
                                href="#contact"
                                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                            >
                                Let&apos;s Connect

                                <ArrowUpRight size={16} />

                            </a>

                        </BentoCard>

                    </aside>

                </div>

                {/* Journey closing banner */}

                <div className="relative isolate mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-surface/60 p-8 text-center sm:p-12">

                    <div
                        aria-hidden="true"
                        className="grid-background absolute inset-0 -z-10 opacity-30"
                    />

                    <Sparkles
                        size={30}
                        className="mx-auto mb-5 text-accent"
                    />

                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        The Journey Continues
                    </p>

                    <h3 className="font-display text-3xl font-bold sm:text-4xl">
                        Always Learning.
                        <span className="gradient-text">
                            {" "}Always Building.
                        </span>
                    </h3>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted">
                        Every project, challenge and learning
                        experience is another step toward
                        becoming a better engineer.
                    </p>

                    <a
                        href="#certifications"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/10 px-5 py-3 text-sm font-medium text-blue-300 transition-colors hover:bg-primary/20"
                    >
                        Explore My Credentials
                        <ArrowUpRight size={17} aria-hidden="true" />
                    </a>

                </div>

            </div>
        </section>
    );
}
