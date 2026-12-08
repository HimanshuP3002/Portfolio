
"use client";

import { useState } from "react";

import {
    motion,
    AnimatePresence,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    Search,
    X,
    FolderGit2,
    GitFork,
    ArrowUpRight,
    Layers3,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";

import {
    projects,
    projectCategories,
} from "@/data/projects";

import { personalData } from "@/data/personal";
import type { ProjectCategory } from "@/types/projects";
import { cn } from "@/lib/utils";

export default function Projects() {
    const reducedMotion = usePrefersReducedMotion();

    const [category, setCategory] =
        useState<ProjectCategory | "all">("all");

    const [search, setSearch] = useState("");

    const query = search.trim().toLowerCase();

    const filteredProjects = projects.filter((project) => {
        const matchesCategory =
            category === "all" ||
            project.category === category;

        const matchesSearch =
            project.name.toLowerCase().includes(query) ||
            project.shortName.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            project.technologies.some((technology) =>
                technology.name.toLowerCase().includes(query)
            );

        return matchesCategory && matchesSearch;
    });

    const activeCategories = projectCategories.filter(
        (item) =>
            item.id === "all" ||
            projects.some(
                (project) => project.category === item.id
            )
    );

    const featuredCount = projects.filter(
        (project) => project.featured
    ).length;

    return (
        <section
            id="projects"
            aria-labelledby="projects-heading"
            className="
        section-padding relative isolate
        overflow-hidden border-t border-white/5
      "
        >

            {/* Ambient background */}

            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          left-0 top-1/4 -z-10 h-96 w-96
          rounded-full bg-primary/5 blur-[150px]
        "
            />

            <div
                aria-hidden="true"
                className="
          pointer-events-none absolute
          bottom-0 right-0 -z-10 h-96 w-96
          rounded-full bg-secondary/5 blur-[150px]
        "
            />

            <div className="container-custom">

                {/* Section heading */}

                <SectionHeading
                    headingId="projects-heading"
                    label="04 / SELECTED WORK"
                    title="Ideas Into"
                    highlight="Reality."
                    description="A collection of practical software projects exploring artificial intelligence, full stack development and meaningful digital solutions."
                />

                {/* Project overview */}

                <div className="mb-8 grid gap-4 sm:grid-cols-2">

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-surface/60 p-5">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                            <FolderGit2 size={24} />
                        </div>

                        <div>
                            <p className="font-display text-3xl font-bold">
                                {projects.length}
                            </p>

                            <p className="mt-1 text-xs text-muted">
                                Portfolio Projects
                            </p>
                        </div>

                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-surface/60 p-5">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-400">
                            <Layers3 size={24} />
                        </div>

                        <div>
                            <p className="font-display text-3xl font-bold">
                                {featuredCount}
                            </p>

                            <p className="mt-1 text-xs text-muted">
                                Featured Projects
                            </p>
                        </div>

                    </div>
                </div>

                {/* Filters and search */}

                <div className="mb-8 rounded-2xl border border-white/[0.08] bg-surface/50 p-4 sm:p-5">

                    <div className="flex flex-col gap-5">

                        <div
                            role="group"
                            aria-label="Filter projects"
                            className="flex flex-wrap gap-2"
                        >
                            {activeCategories.map((item) => {
                                const active = category === item.id;

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => setCategory(item.id)}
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
                                                        : "active-project-category"
                                                }
                                                className="
                          absolute inset-0 -z-10
                          rounded-xl border
                          border-primary/40 bg-primary/20
                        "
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

                        {/* Project search */}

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
                                    placeholder="Search projects or technologies..."
                                    aria-label="Search projects"
                                    className="
                    w-full rounded-xl border
                    border-white/10 bg-background/60
                    py-3 pl-11 pr-10 text-base
                    outline-none transition-colors
                    placeholder:text-muted/70
                    focus:border-primary/50
                  "
                                />

                                {search && (
                                    <button
                                        type="button"
                                        onClick={() => setSearch("")}
                                        aria-label="Clear project search"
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
                                SHOWING {filteredProjects.length} /{" "}
                                {projects.length}
                            </p>

                        </div>
                    </div>
                </div>

                {/* Project gallery */}

                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">

                    <AnimatePresence initial={false}>

                        {filteredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                            />
                        ))}

                    </AnimatePresence>

                    {/* Empty search state */}

                    {filteredProjects.length === 0 && (
                        <div className="col-span-full rounded-3xl border border-white/10 bg-surface/50 p-12 text-center">

                            <Search
                                size={36}
                                className="mx-auto mb-5 text-muted"
                            />

                            <h3 className="font-display text-2xl">
                                No projects found
                            </h3>

                            <p className="mt-3 text-sm text-muted">
                                Try another technology, project name
                                or category.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setCategory("all");
                                }}
                                className="mt-6 rounded-xl bg-primary/15 px-5 py-3 text-sm font-medium text-blue-300"
                            >
                                Reset filters
                            </button>

                        </div>
                    )}

                </div>

                <div className="mt-10 text-center">
                    <a
                        href="#github"
                        className="inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/10 px-6 py-3 text-sm font-medium text-blue-300 transition-colors hover:bg-primary/20"
                    >
                        Explore My GitHub Activity
                    </a>
                </div>

                {/* GitHub exploration banner */}

                <div className="relative isolate mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-surface/70 p-7 sm:p-10">

                    <div
                        aria-hidden="true"
                        className="grid-background pointer-events-none absolute inset-0 -z-10 opacity-30"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-24 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-[100px]"
                    />

                    <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">

                        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">

                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-white/10 bg-white/5">
                                <GitFork
                                    size={36}
                                    strokeWidth={1.5}
                                />
                            </div>

                            <div>
                                <p className="mb-2 font-mono text-[10px] tracking-widest text-accent">
                                    OPEN SOURCE & DEVELOPMENT
                                </p>

                                <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                                    There&apos;s more on GitHub.
                                </h3>

                                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                                    Explore my repositories, experiments,
                                    learning projects and ongoing
                                    development work.
                                </p>
                            </div>

                        </div>

                        <a
                            href={personalData.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                inline-flex shrink-0 items-center
                gap-3 rounded-xl border border-primary/25
                bg-primary/10 px-6 py-3.5
                text-sm font-semibold text-blue-300
                transition-colors hover:bg-primary/20
              "
                        >
                            Explore GitHub

                            <ArrowUpRight size={18} />
                        </a>

                    </div>
                </div>

            </div>
        </section>
    );
}
