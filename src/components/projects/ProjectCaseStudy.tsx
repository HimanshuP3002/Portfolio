
import Link from "next/link";

import {
    Target,
    Lightbulb,
    BookOpen,
    CheckCircle2,
    AlertTriangle,
    GraduationCap,
    Rocket,
    ArrowUpRight,
    MessageCircle,
} from "lucide-react";

import ProjectHero from "@/components/projects/ProjectHero";
import ProjectArchitecture from "@/components/projects/ProjectArchitecture";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectNavigation from "@/components/projects/ProjectNavigation";
import BentoCard from "@/components/ui/BentoCard";

import type { Project } from "@/types/projects";

import type {
    ProjectCaseStudyData,
} from "@/types/case-studies";

interface ProjectCaseStudyProps {
    project: Project;
    study: ProjectCaseStudyData;
}

const contents = [
    { id: "overview", label: "Project Overview" },
    { id: "problem-solution", label: "Problem & Solution" },
    { id: "architecture", label: "Technical Architecture" },
    { id: "features", label: "Key Features" },
    { id: "challenges", label: "Technical Challenges" },
    { id: "learning", label: "Learning Outcomes" },
    { id: "future", label: "Future Improvements" },
];

export default function ProjectCaseStudy({
    project,
    study,
}: ProjectCaseStudyProps) {
    return (
        <main
            id="main-content"
            tabIndex={-1}
            className="ambient-background"
        >

            <ProjectHero project={project} />

            <div className="container-custom pb-24">

                <div className="grid items-start gap-10 xl:grid-cols-[240px_minmax(0,1fr)]">

                    {/* Sticky table of contents */}

                    <aside className="hidden xl:sticky xl:top-28 xl:block">

                        <nav
                            aria-label="Case study contents"
                            className="rounded-2xl border border-white/10 bg-surface/60 p-5"
                        >

                            <p className="mb-5 font-mono text-[10px] tracking-widest text-accent">
                                ON THIS PAGE
                            </p>

                            <div className="space-y-2">

                                {contents.map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        className="block rounded-lg px-3 py-2.5 text-xs leading-relaxed text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                                    >
                                        {item.label}
                                    </a>
                                ))}

                            </div>
                        </nav>
                    </aside>

                    {/* Main case study content */}

                    <div className="min-w-0 space-y-16">

                        {/* Project overview */}

                        <section
                            id="overview"
                            className="scroll-mt-28"
                        >

                            <div className="mb-6 flex items-center gap-3">

                                <BookOpen
                                    size={25}
                                    className="text-primary"
                                />

                                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                                    Project Overview
                                </h2>

                            </div>

                            <BentoCard glow="blue">

                                <p className="leading-relaxed text-muted">
                                    {project.caseStudy.overview}
                                </p>

                                <div className="mt-7 rounded-2xl border border-primary/15 bg-primary/5 p-5">

                                    <h3 className="mb-3 font-display text-lg font-semibold">
                                        Project Objective
                                    </h3>

                                    <p className="text-sm leading-relaxed text-muted">
                                        {study.objective}
                                    </p>

                                </div>

                            </BentoCard>
                        </section>

                        {/* Problem and solution */}

                        <section
                            id="problem-solution"
                            className="scroll-mt-28"
                        >

                            <h2 className="mb-7 font-display text-2xl font-semibold sm:text-3xl">
                                Problem & Solution
                            </h2>

                            <div className="grid gap-5 md:grid-cols-2">

                                <BentoCard glow="violet">

                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-400">
                                        <Target size={27} />
                                    </div>

                                    <h3 className="font-display text-xl font-semibold">
                                        The Problem
                                    </h3>

                                    <p className="mt-4 text-sm leading-relaxed text-muted">
                                        {project.caseStudy.problem}
                                    </p>

                                </BentoCard>

                                <BentoCard glow="green">

                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                                        <Lightbulb size={27} />
                                    </div>

                                    <h3 className="font-display text-xl font-semibold">
                                        The Solution
                                    </h3>

                                    <p className="mt-4 text-sm leading-relaxed text-muted">
                                        {project.caseStudy.solution}
                                    </p>

                                </BentoCard>

                            </div>
                        </section>

                        {/* Architecture and workflow */}

                        <ProjectArchitecture
                            architecture={study.architecture}
                            workflow={study.workflow}
                        />

                        {/* Key features */}

                        <section
                            id="features"
                            className="scroll-mt-28"
                        >

                            <h2 className="mb-7 font-display text-2xl font-semibold sm:text-3xl">
                                Key Features
                            </h2>

                            <div className="grid gap-4 sm:grid-cols-2">

                                {project.features.map((feature, index) => (
                                    <BentoCard
                                        key={feature}
                                        delay={index * 0.05}
                                        glow="green"
                                        className="p-5 sm:p-6"
                                    >

                                        <div className="flex items-start gap-4">

                                            <CheckCircle2
                                                size={23}
                                                className="mt-0.5 shrink-0 text-emerald-400"
                                            />

                                            <h3 className="text-sm font-medium leading-relaxed">
                                                {feature}
                                            </h3>

                                        </div>
                                    </BentoCard>
                                ))}

                            </div>
                        </section>

                        {/* Screenshot gallery */}

                        <ProjectGallery
                            screenshots={study.screenshots}
                        />

                        {/* Technical challenges */}

                        <section
                            id="challenges"
                            className="scroll-mt-28"
                        >

                            <div className="mb-7 flex items-center gap-3">

                                <AlertTriangle
                                    size={24}
                                    className="text-amber-400"
                                />

                                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                                    Technical Challenges
                                </h2>

                            </div>

                            <div className="grid gap-4">

                                {study.challenges.map((challenge, index) => (
                                    <BentoCard
                                        key={challenge.title}
                                        glow="none"
                                        delay={index * 0.05}
                                    >

                                        <div className="flex items-start gap-4">

                                            <span className="font-mono text-sm text-amber-400">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <div>

                                                <h3 className="font-display text-lg font-semibold">
                                                    {challenge.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-relaxed text-muted">
                                                    {challenge.description}
                                                </p>

                                            </div>
                                        </div>

                                    </BentoCard>
                                ))}

                            </div>
                        </section>

                        {/* Learning outcomes */}

                        <section
                            id="learning"
                            className="scroll-mt-28"
                        >

                            <div className="mb-7 flex items-center gap-3">

                                <GraduationCap
                                    size={27}
                                    className="text-violet-400"
                                />

                                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                                    Learning Outcomes
                                </h2>

                            </div>

                            <BentoCard glow="violet">

                                <div className="space-y-5">

                                    {study.learningOutcomes.map((outcome) => (
                                        <div
                                            key={outcome}
                                            className="flex items-start gap-3"
                                        >

                                            <CheckCircle2
                                                size={18}
                                                className="mt-0.5 shrink-0 text-violet-400"
                                            />

                                            <p className="text-sm leading-relaxed text-muted">
                                                {outcome}
                                            </p>

                                        </div>
                                    ))}

                                </div>
                            </BentoCard>
                        </section>

                        {/* Future improvements */}

                        <section
                            id="future"
                            className="scroll-mt-28"
                        >

                            <div className="mb-7 flex items-center gap-3">

                                <Rocket
                                    size={25}
                                    className="text-accent"
                                />

                                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                                    Future Improvements
                                </h2>

                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">

                                {study.futureImprovements.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-start gap-3 rounded-2xl border border-dashed border-white/15 bg-surface/40 p-5"
                                    >

                                        <Rocket
                                            size={17}
                                            className="mt-0.5 shrink-0 text-accent"
                                        />

                                        <p className="text-sm leading-relaxed text-muted">
                                            {item}
                                        </p>

                                    </div>
                                ))}

                            </div>
                        </section>

                        {/* Collaboration CTA */}

                        <div className="relative isolate overflow-hidden rounded-[28px] border border-primary/20 bg-primary/5 p-8 sm:p-10">

                            <div
                                aria-hidden="true"
                                className="grid-background absolute inset-0 -z-10 opacity-30"
                            />

                            <MessageCircle
                                size={30}
                                className="mb-5 text-primary"
                            />

                            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                                Interested in this project?
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                                I am open to discussing technical ideas,
                                project collaborations and development
                                opportunities.
                            </p>

                            <Link
                                href="/#contact"
                                className="mt-6 inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                            >
                                Let&apos;s Connect
                                <ArrowUpRight size={17} />
                            </Link>

                        </div>

                        {/* Previous and next project */}

                        <ProjectNavigation
                            currentProject={project}
                        />

                    </div>
                </div>
            </div>
        </main>
    );
}
