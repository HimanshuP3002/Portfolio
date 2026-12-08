
import Link from "next/link";

import {
    ArrowLeft,
    ArrowRight,
    LayoutGrid,
} from "lucide-react";

import { projects } from "@/data/projects";
import type { Project } from "@/types/projects";

interface ProjectNavigationProps {
    currentProject: Project;
}

export default function ProjectNavigation({
    currentProject,
}: ProjectNavigationProps) {
    const availableProjects = projects.filter(
        (project) => project.caseStudy.available
    );

    const currentIndex = availableProjects.findIndex(
        (project) => project.id === currentProject.id
    );

    const previousProject =
        availableProjects[currentIndex - 1];

    const nextProject =
        availableProjects[currentIndex + 1];

    return (
        <nav
            aria-label="Project case study navigation"
            className="border-t border-white/10 pt-10"
        >

            <div className="grid gap-4 md:grid-cols-2">

                {previousProject ? (
                    <Link
                        href={`/projects/${previousProject.slug}`}
                        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-surface/60 p-6 transition-colors hover:border-primary/30"
                    >

                        <ArrowLeft
                            size={24}
                            className="shrink-0 text-primary transition-transform motion-safe:group-hover:-translate-x-1"
                        />

                        <div>
                            <p className="text-xs text-muted">
                                Previous Project
                            </p>

                            <h3 className="mt-2 font-display text-lg font-semibold">
                                {previousProject.name}
                            </h3>
                        </div>

                    </Link>
                ) : (
                    <div />
                )}

                {nextProject && (
                    <Link
                        href={`/projects/${nextProject.slug}`}
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-surface/60 p-6 transition-colors hover:border-primary/30"
                    >

                        <div>
                            <p className="text-xs text-muted">
                                Next Project
                            </p>

                            <h3 className="mt-2 font-display text-lg font-semibold">
                                {nextProject.name}
                            </h3>
                        </div>

                        <ArrowRight
                            size={24}
                            className="shrink-0 text-primary transition-transform motion-safe:group-hover:translate-x-1"
                        />

                    </Link>
                )}

            </div>

            <div className="mt-8 flex justify-center">

                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm transition-colors hover:bg-white/10"
                >
                    <LayoutGrid size={18} />
                    View All Projects
                </Link>

            </div>
        </nav>
    );
}
