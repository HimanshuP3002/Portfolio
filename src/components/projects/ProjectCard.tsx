
"use client";

import { useState } from "react";
import Link from "next/link";

import {
    motion,
    AnimatePresence,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    ArrowUpRight,
    ArrowRight,
    GitFork,
    ExternalLink,
    ChevronDown,
    Check,
} from "lucide-react";

import ProjectPreview from "@/components/projects/ProjectPreview";
import TechnologyIcon from "@/components/ui/TechnologyIcon";

import {
    projectCategories,
    projectStatuses,
} from "@/data/projects";

import type { Project } from "@/types/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({
    project,
}: ProjectCardProps) {
    const [expanded, setExpanded] = useState(false);

    const reducedMotion = usePrefersReducedMotion();

    const status = projectStatuses[project.status];

    const category = projectCategories.find(
        (item) => item.id === project.category
    )?.label;

    const featuresId = `project-features-${project.id}`;

    return (
        <motion.article
            layout={!reducedMotion}
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: 15 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
                duration: reducedMotion ? 0 : 0.3,
            }}
            className="
        project-card group relative
        flex h-full min-w-0 flex-col
        overflow-hidden rounded-[24px]
        border border-white/[0.08]
        bg-surface/70
      "
        >

            {/* Project screenshot */}

            <ProjectPreview project={project} />

            {/* Project content */}

            <div className="flex flex-1 flex-col p-6 sm:p-7">

                {/* Category and status */}

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                    <span
                        className="font-mono text-[10px] uppercase tracking-widest"
                        style={{ color: project.color }}
                    >
                        {category}
                    </span>

                    <span
                        className={cn(
                            "flex items-center gap-2 text-xs",
                            status.className
                        )}
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />

                        {status.label}
                    </span>

                </div>

                {/* Project name */}

                <h3 className="font-display text-2xl font-bold sm:text-3xl">
                    {project.name}
                </h3>

                <p
                    className="mt-2 text-sm font-medium"
                    style={{ color: project.color }}
                >
                    {project.tagline}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                    {project.description}
                </p>

                {/* Technology stack */}

                <div className="mb-6 mt-6">

                    <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted">
                        Technology Stack
                    </p>

                    <div className="flex flex-wrap gap-2">

                        {project.technologies.map((technology) => (
                            <span
                                key={technology.id}
                                className="
                  inline-flex items-center gap-2
                  rounded-lg border border-white/[0.07]
                  bg-white/[0.025] px-3 py-2
                  text-xs text-muted
                "
                            >
                                <TechnologyIcon
                                    id={technology.id}
                                    color={technology.color}
                                    className="h-4 w-4"
                                />

                                {technology.name}
                            </span>
                        ))}

                    </div>
                </div>

                {/* Expandable project features */}

                <div className="mt-auto">

                    <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={featuresId}
                        onClick={() => setExpanded(!expanded)}
                        className="
              flex w-full items-center justify-between
              gap-3 border-t border-white/10 py-4
              text-left text-sm font-medium
              transition-colors hover:text-primary
            "
                    >
                        {expanded
                            ? "Hide project features"
                            : "Explore project features"}

                        <ChevronDown
                            size={17}
                            className={cn(
                                "shrink-0 transition-transform",
                                expanded && "rotate-180"
                            )}
                        />
                    </button>

                    <div id={featuresId}>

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
                                    <div className="space-y-3 pb-6">

                                        {project.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="flex items-start gap-3"
                                            >
                                                <Check
                                                    size={16}
                                                    className="mt-0.5 shrink-0"
                                                    style={{ color: project.color }}
                                                />

                                                <span className="text-sm text-muted">
                                                    {feature}
                                                </span>
                                            </div>
                                        ))}

                                    </div>
                                </motion.div>
                            )}

                        </AnimatePresence>

                    </div>

                    {/* Project action buttons */}

                    <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">

                        {project.caseStudy.available && (
                            <Link
                                href={`/projects/${project.slug}`}
                                className="
                  inline-flex flex-1 items-center
                  justify-center gap-2 rounded-xl
                  bg-primary px-4 py-3 text-xs
                  font-semibold text-slate-950
                  transition-colors hover:bg-cyan-300
                "
                            >
                                Case Study

                                <ArrowRight size={15} />
                            </Link>
                        )}

                        <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                inline-flex flex-1 items-center
                justify-center gap-2 rounded-xl
                border border-white/10 bg-white/5
                px-4 py-3 text-xs font-medium
                transition-colors hover:bg-white/10
              "
                        >
                            <GitFork size={16} />

                            Source Code

                            <ArrowUpRight size={14} />
                        </a>

                        {project.links.demo && (
                            <a
                                href={project.links.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  inline-flex flex-1 items-center
                  justify-center gap-2 rounded-xl
                  border border-primary/20
                  bg-primary/10 px-4 py-3
                  text-xs font-medium text-blue-300
                  transition-colors hover:bg-primary/20
                "
                            >
                                <ExternalLink size={15} />

                                Live Demo
                            </a>
                        )}

                    </div>

                </div>
            </div>
        </motion.article>
    );
}
