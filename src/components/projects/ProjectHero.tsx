
import Link from "next/link";

import {
    ArrowLeft,
    ArrowUpRight,
    GitFork,
    ExternalLink,
} from "lucide-react";

import ProjectPreview from "@/components/projects/ProjectPreview";
import TechnologyIcon from "@/components/ui/TechnologyIcon";

import {
    projectCategories,
    projectStatuses,
} from "@/data/projects";

import type { Project } from "@/types/projects";
import { cn } from "@/lib/utils";

interface ProjectHeroProps {
    project: Project;
}

export default function ProjectHero({
    project,
}: ProjectHeroProps) {
    const status = projectStatuses[project.status];

    const category = projectCategories.find(
        (item) => item.id === project.category
    )?.label;

    return (
        <header className="relative isolate overflow-hidden pb-12 pt-36 sm:pt-44">

            {/* Ambient project lighting */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 -z-10 h-96 w-96 rounded-full opacity-10 blur-[150px]"
                style={{ backgroundColor: project.color }}
            />

            <div className="container-custom">

                {/* Back navigation */}

                <Link
                    href="/#projects"
                    className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                    <ArrowLeft size={17} />
                    Back to Projects
                </Link>

                {/* Project heading */}

                <div className="mb-10">

                    <p
                        className="mb-5 font-mono text-xs uppercase tracking-[0.2em]"
                        style={{ color: project.color }}
                    >
                        Project Case Study / {project.shortName}
                    </p>

                    <h1 className="max-w-5xl font-display text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                        {project.name}
                        <span style={{ color: project.color }}>
                            .
                        </span>
                    </h1>

                    <p
                        className="mt-5 text-xl font-medium"
                        style={{ color: project.color }}
                    >
                        {project.tagline}
                    </p>

                    <p className="mt-5 max-w-3xl leading-relaxed text-muted sm:text-lg">
                        {project.description}
                    </p>

                    {/* Project actions */}

                    <div className="mt-8 flex flex-wrap gap-3">

                        <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                        >
                            <GitFork size={18} />
                            View Source Code
                            <ArrowUpRight size={16} />
                        </a>

                        {project.links.demo && (
                            <a
                                href={project.links.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-white/10"
                            >
                                <ExternalLink size={17} />
                                Live Demo
                            </a>
                        )}

                    </div>
                </div>

                {/* Technology badges */}

                <div className="mb-8 flex flex-wrap gap-3">

                    {project.technologies.map((technology) => (
                        <span
                            key={technology.id}
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface/70 px-4 py-2.5 text-xs text-muted"
                        >
                            <TechnologyIcon
                                id={technology.id}
                                color={technology.color}
                                className="h-5 w-5"
                            />

                            {technology.name}
                        </span>
                    ))}

                </div>

                {/* Main project preview */}

                <div className="group overflow-hidden rounded-[24px] border border-white/10 shadow-2xl">

                    <ProjectPreview project={project} eager />

                </div>

                {/* Project overview */}

                <div className="mt-6 grid gap-4 sm:grid-cols-3">

                    <div className="glass-panel p-6">
                        <p className="font-mono text-[10px] tracking-widest text-muted">
                            CATEGORY
                        </p>

                        <p className="mt-3 font-display text-lg font-semibold">
                            {category}
                        </p>
                    </div>

                    <div className="glass-panel p-6">
                        <p className="font-mono text-[10px] tracking-widest text-muted">
                            PROJECT STATUS
                        </p>

                        <p
                            className={cn(
                                "mt-3 flex items-center gap-2 font-display text-lg font-semibold",
                                status.className
                            )}
                        >
                            <span className="h-2 w-2 rounded-full bg-current" />
                            {status.label}
                        </p>
                    </div>

                    <div className="glass-panel p-6">
                        <p className="font-mono text-[10px] tracking-widest text-muted">
                            TECHNOLOGIES
                        </p>

                        <p className="mt-3 font-display text-lg font-semibold">
                            {project.technologies.length} Technologies
                        </p>
                    </div>

                </div>
            </div>
        </header>
    );
}
