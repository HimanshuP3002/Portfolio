
"use client";

import { useState } from "react";

import {
    AnimatePresence,
    motion,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    Layers3,
    BrainCircuit,
    Code2,
    BookOpen,
    Sparkles,
    ArrowUpRight,
    Search,
    X,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import SkillCard from "@/components/ui/SkillCard";
import TechnologyIcon from "@/components/ui/TechnologyIcon";

import {
    skills,
    skillCategories,
    skillLevels,
    learningTopics,
} from "@/data/skills";

import type { SkillCategory } from "@/types/skills";
import { cn } from "@/lib/utils";

export default function Skills() {
    const reducedMotion = usePrefersReducedMotion();

    const [category, setCategory] =
        useState<SkillCategory | "all">("all");

    const [search, setSearch] = useState("");

    const [selectedId, setSelectedId] =
        useState("python");

    const query = search.trim().toLowerCase();

    const filteredSkills = skills.filter((skill) => {
        const matchesCategory =
            category === "all" ||
            skill.category === category;

        const matchesSearch =
            skill.name.toLowerCase().includes(query) ||
            skill.description.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    const selectedSkill =
        filteredSkills.find(
            (skill) => skill.id === selectedId
        ) ?? filteredSkills[0];

    const projectSkills = skills.filter(
        (skill) => skill.level === "project"
    ).length;

    const overview = [
        {
            value: skills.length,
            label: "Technologies",
            icon: Layers3,
            color: "text-blue-400",
        },
        {
            value: skillCategories.length - 1,
            label: "Technical Categories",
            icon: Code2,
            color: "text-cyan-400",
        },
        {
            value: projectSkills,
            label: "Project Technologies",
            icon: BrainCircuit,
            color: "text-violet-400",
        },
    ];

    return (
        <section
            id="skills"
            aria-labelledby="skills-heading"
            className="section-padding relative isolate overflow-hidden border-t border-white/5"
        >
            {/* Ambient background */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/3 top-0 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[150px]"
            />

            <div className="container-custom">

                {/* Section heading */}

                <SectionHeading
                    headingId="skills-heading"
                    label="02 / TECHNOLOGIES"
                    title="My Technical"
                    highlight="Ecosystem."
                    description="The languages, frameworks and intelligent technologies I use to transform ideas into practical digital solutions."
                />

                {/* Technology overview */}

                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

                    {overview.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <BentoCard
                                key={item.label}
                                delay={index * 0.05}
                                className="p-5 sm:p-6"
                            >
                                <div className="flex items-center gap-4">

                                    <div
                                        className={cn(
                                            "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5",
                                            item.color
                                        )}
                                    >
                                        <Icon size={24} />
                                    </div>

                                    <div>
                                        <p
                                            className={cn(
                                                "font-display text-3xl font-bold",
                                                item.color
                                            )}
                                        >
                                            {item.value}
                                        </p>

                                        <p className="mt-1 text-xs text-muted">
                                            {item.label}
                                        </p>
                                    </div>

                                </div>
                            </BentoCard>
                        );
                    })}

                </div>

                {/* Filters and search */}

                <div className="mb-6 rounded-2xl border border-white/[0.08] bg-surface/50 p-4 sm:p-5">

                    <div className="flex flex-col gap-5">

                        <div
                            role="group"
                            aria-label="Filter technologies"
                            className="flex flex-wrap gap-2"
                        >
                            {skillCategories.map((item) => {
                                const active = category === item.id;

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => setCategory(item.id)}
                                        className={cn(
                                            "relative isolate rounded-xl px-4 py-2.5 text-xs font-medium transition-colors sm:text-sm",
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
                                                        : "active-skill-category"
                                                }
                                                className="absolute inset-0 -z-10 rounded-xl border border-primary/40 bg-primary/20"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 350,
                                                    damping: 30,
                                                }}
                                            />
                                        )}

                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Search field */}

                        <div className="flex flex-wrap items-center justify-between gap-4">

                            <div className="relative w-full max-w-sm">

                                <Search
                                    size={17}
                                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                                />

                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Search technologies..."
                                    aria-label="Search technologies"
                                    className="w-full rounded-xl border border-white/10 bg-background/60 py-3 pl-11 pr-10 text-base outline-none transition-colors placeholder:text-muted/70 focus:border-primary/50"
                                />

                                {search && (
                                    <button
                                        type="button"
                                        onClick={() => setSearch("")}
                                        aria-label="Clear search"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-foreground"
                                    >
                                        <X size={16} />
                                    </button>
                                )}

                            </div>

                            <p
                                aria-live="polite"
                                className="font-mono text-xs text-muted"
                            >
                                SHOWING {filteredSkills.length} /{" "}
                                {skills.length}
                            </p>

                        </div>
                    </div>
                </div>

                {/* Interactive technology grid */}

                <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">

                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-4">

                        <AnimatePresence initial={false}>
                            {filteredSkills.map((skill) => (
                                <SkillCard
                                    key={skill.id}
                                    skill={skill}
                                    selected={selectedSkill?.id === skill.id}
                                    onSelect={() => setSelectedId(skill.id)}
                                />
                            ))}
                        </AnimatePresence>

                        {filteredSkills.length === 0 && (
                            <div className="col-span-full rounded-2xl border border-white/10 p-12 text-center">

                                <Search
                                    size={32}
                                    className="mx-auto mb-4 text-muted"
                                />

                                <h3 className="font-display text-xl">
                                    No technologies found
                                </h3>

                                <p className="mt-3 text-sm text-muted">
                                    Try a different search or category.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setCategory("all");
                                    }}
                                    className="mt-5 rounded-xl bg-primary/15 px-5 py-3 text-sm text-blue-300"
                                >
                                    Reset filters
                                </button>

                            </div>
                        )}

                    </div>

                    {/* Selected technology panel */}

                    <aside className="min-w-0 xl:sticky xl:top-28">

                        <BentoCard glow="blue">

                            <p className="mb-6 font-mono text-xs tracking-widest text-accent">
                                TECHNOLOGY INSIGHT
                            </p>

                            {selectedSkill ? (
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={selectedSkill.id}
                                        initial={
                                            reducedMotion
                                                ? false
                                                : { opacity: 0, y: 8 }
                                        }
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{
                                            duration: reducedMotion ? 0 : 0.2,
                                        }}
                                    >

                                        <div
                                            className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border"
                                            style={{
                                                backgroundColor: `${selectedSkill.color}12`,
                                                borderColor: `${selectedSkill.color}30`,
                                                boxShadow: `0 0 40px ${selectedSkill.color}12`,
                                            }}
                                        >
                                            <TechnologyIcon
                                                id={selectedSkill.id}
                                                color={selectedSkill.color}
                                                className="h-12 w-12"
                                            />
                                        </div>

                                        <h3 className="break-words font-display text-2xl font-bold">
                                            {selectedSkill.name}
                                        </h3>

                                        <p className="mt-3 text-sm leading-relaxed text-muted">
                                            {selectedSkill.description}
                                        </p>

                                        <div className="my-6 h-px bg-white/10" />

                                        <p className="text-xs text-muted">
                                            Category
                                        </p>

                                        <p className="mt-2 text-sm font-medium">
                                            {
                                                skillCategories.find(
                                                    (item) =>
                                                        item.id === selectedSkill.category
                                                )?.label
                                            }
                                        </p>

                                        <p className="mt-6 text-xs text-muted">
                                            Familiarity
                                        </p>

                                        <p
                                            className={cn(
                                                "mt-2 text-sm font-medium",
                                                skillLevels[selectedSkill.level].className
                                            )}
                                        >
                                            {skillLevels[selectedSkill.level].label}
                                        </p>

                                        <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.025] p-4">
                                            <p className="text-xs leading-relaxed text-muted">
                                                My technical ecosystem continues
                                                to evolve through hands-on
                                                projects and continuous learning.
                                            </p>
                                        </div>

                                    </motion.div>
                                </AnimatePresence>
                            ) : (
                                <p className="text-sm text-muted">
                                    Select a technology to explore its details.
                                </p>
                            )}

                        </BentoCard>

                    </aside>
                </div>

                {/* Currently learning */}

                <div className="mt-16">

                    <div className="mb-7 flex items-center gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-400">
                            <BookOpen size={23} />
                        </div>

                        <div>
                            <h3 className="font-display text-2xl font-semibold">
                                Currently Learning
                            </h3>

                            <p className="mt-1 text-sm text-muted">
                                Always curious. Always improving.
                            </p>
                        </div>

                    </div>

                    <div className="grid gap-4 md:grid-cols-3">

                        {learningTopics.map((topic, index) => (
                            <BentoCard
                                key={topic.title}
                                delay={index * 0.05}
                                glow="violet"
                            >

                                <Sparkles
                                    size={24}
                                    style={{ color: topic.color }}
                                />

                                <h4 className="mt-5 font-display text-lg font-semibold">
                                    {topic.title}
                                </h4>

                                <p className="mt-3 text-sm leading-relaxed text-muted">
                                    {topic.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-xs text-amber-400">

                                    <span className="h-2 w-2 rounded-full bg-amber-400 motion-safe:animate-pulse" />

                                    In progress

                                </div>

                            </BentoCard>
                        ))}

                    </div>
                </div>

                {/* Bottom CTA */}

                <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-primary/15 bg-primary/5 p-6 sm:flex-row sm:items-center">

                    <div>
                        <h3 className="font-display text-lg font-semibold">
                            From knowledge to implementation.
                        </h3>

                        <p className="mt-2 text-sm text-muted">
                            Explore how I apply these technologies
                            in practical software projects.
                        </p>
                    </div>

                    <a
                        href="#projects"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-5 py-3 text-sm font-medium text-blue-300 transition-colors hover:bg-primary/20"
                    >
                        Explore My Projects
                        <ArrowUpRight size={17} />
                    </a>

                </div>
            </div>
        </section>
    );
}
