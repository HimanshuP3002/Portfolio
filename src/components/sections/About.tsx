
import Image from "next/image";

import {
    ArrowUpRight,
    BrainCircuit,
    Code2,
    Fingerprint,
    GraduationCap,
    MapPin,
    Target,
    Sparkles,
    GitFork,
    BookOpen,
    UserRound,
    Quote,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { personalData } from "@/data/personal";

export default function About() {
    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className="section-padding relative isolate overflow-hidden border-t border-white/5"
        >
            {/* Ambient background */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[140px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-secondary/5 blur-[140px]"
            />

            <div className="container-custom">

                {/* Section heading */}

                <SectionHeading
                    headingId="about-heading"
                    label="01 / INTRODUCTION"
                    title="Beyond the"
                    highlight="Code."
                    description={
                        personalData.about.shortDescription
                    }
                />

                {/* Main bento grid */}

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:gap-5">

                    {/* 01 - Profile card */}

                    <BentoCard
                        className="md:col-span-1 xl:col-span-4 xl:row-span-2"
                        glow="blue"
                    >
                        <div className="flex h-full flex-col">

                            {/* Profile photograph */}

                            <div className="relative mb-6 aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-surface-elevated">

                                {personalData.profile.hasPhoto ? (
                                    <Image
                                        src={personalData.profile.image}
                                        alt={personalData.fullName}
                                        fill
                                        sizes="(max-width: 768px) 90vw, 400px"
                                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full flex-col items-center justify-center gap-5 bg-linear-to-br from-primary/10 via-background to-secondary/10">

                                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
                                            <UserRound
                                                size={44}
                                                className="text-primary"
                                            />
                                        </div>

                                        <span className="font-display text-4xl font-bold tracking-widest text-white/20">
                                            HP
                                        </span>

                                    </div>
                                )}

                                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent" />

                                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-background/70 px-3 py-2 backdrop-blur-xl">

                                    <span className="h-2 w-2 rounded-full bg-emerald-400" />

                                    <span className="text-xs text-emerald-300">
                                        {personalData.availability}
                                    </span>

                                </div>
                            </div>

                            <h3 className="font-display text-2xl font-bold">
                                {personalData.fullName}
                            </h3>

                            <p className="mt-2 text-sm text-primary">
                                {personalData.role}
                            </p>

                            <div className="mt-5 flex items-center gap-2 text-sm text-muted">
                                <MapPin size={16} />

                                {personalData.location.state},{" "}
                                {personalData.location.country}
                            </div>

                            <a
                                href={personalData.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm transition-colors hover:border-primary/30 hover:bg-primary/10"
                            >
                                <span className="flex items-center gap-2">
                                    <GitFork size={17} />

                                    Explore GitHub
                                </span>

                                <ArrowUpRight size={16} />
                            </a>
                        </div>
                    </BentoCard>

                    {/* 02 - Professional introduction */}

                    <BentoCard
                        className="xl:col-span-8"
                        delay={0.05}
                        glow="violet"
                    >
                        <div className="about-card-icon mb-6 bg-primary/10 text-primary">
                            <Fingerprint size={24} />
                        </div>

                        <p className="mb-3 font-mono text-xs tracking-widest text-muted">
                            THE DEVELOPER BEHIND THE SCREEN
                        </p>

                        <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                            Who I Am
                        </h3>

                        <p className="mt-5 text-base leading-relaxed text-foreground/90">
                            {personalData.about.introduction}
                        </p>

                        <p className="mt-4 leading-relaxed text-muted">
                            {personalData.about.description}
                        </p>

                        <div className="mt-7 flex flex-wrap gap-2">
                            {personalData.about.values.map((value) => (
                                <span
                                    key={value}
                                    className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs text-blue-300"
                                >
                                    {value}
                                </span>
                            ))}
                        </div>
                    </BentoCard>

                    {/* 03 - Education */}

                    <BentoCard
                        className="xl:col-span-5"
                        delay={0.1}
                        glow="violet"
                    >
                        <div className="about-card-icon mb-5 bg-violet-500/10 text-violet-400">
                            <GraduationCap size={24} />
                        </div>

                        <h3 className="font-display text-xl font-semibold">
                            Education
                        </h3>

                        <p className="mt-4 font-medium text-foreground">
                            {personalData.education.degree}
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-muted">
                            {personalData.education.institution}
                        </p>

                        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">

                            <div>
                                <span className="font-display text-4xl font-bold text-violet-400">
                                    {personalData.education.graduation}
                                </span>

                                <p className="mt-1 text-xs text-muted">
                                    Expected graduation
                                </p>
                            </div>

                            <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
                                {personalData.education.status}
                            </span>

                        </div>
                    </BentoCard>

                    {/* 04 - Location */}

                    <BentoCard
                        className="xl:col-span-3"
                        delay={0.15}
                        glow="cyan"
                    >
                        <div className="about-card-icon mb-5 bg-cyan-500/10 text-cyan-400">
                            <MapPin size={24} />
                        </div>

                        <h3 className="font-display text-xl font-semibold">
                            Based in
                        </h3>

                        <p className="mt-3 text-lg font-medium">
                            {personalData.location.state}
                        </p>

                        <p className="mt-1 text-sm text-muted">
                            {personalData.location.country}
                        </p>

                        {/* Decorative digital globe */}

                        <div
                            aria-hidden="true"
                            className="relative mx-auto mt-5 flex h-28 w-28 items-center justify-center"
                        >
                            <div className="absolute inset-0 rounded-full border border-cyan-400/25" />

                            <div className="absolute inset-y-0 left-1/4 right-1/4 rounded-[50%] border border-cyan-400/20" />

                            <div className="absolute inset-x-0 top-1/4 bottom-1/4 rounded-[50%] border border-cyan-400/20" />

                            <div className="absolute h-px w-full bg-cyan-400/20" />

                            <div className="absolute h-full w-px bg-cyan-400/20" />

                            <div className="absolute right-6 top-8 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_20px_#22D3EE]" />
                        </div>

                        <p className="mt-3 text-center font-mono text-[10px] tracking-widest text-muted">
                            IST / UTC +05:30
                        </p>
                    </BentoCard>

                    {/* 05 - Technical interests */}

                    <BentoCard
                        className="xl:col-span-4"
                        delay={0.05}
                        glow="blue"
                    >
                        <div className="about-card-icon mb-5 bg-primary/10 text-primary">
                            <BrainCircuit size={24} />
                        </div>

                        <h3 className="font-display text-xl font-semibold">
                            My Interests
                        </h3>

                        <div className="mt-5 space-y-3">
                            {personalData.interests.map((interest) => (
                                <div
                                    key={interest}
                                    className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-3"
                                >
                                    <Code2
                                        size={16}
                                        className="shrink-0 text-primary"
                                    />

                                    <span className="text-sm text-muted">
                                        {interest}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </BentoCard>

                    {/* 06 - Career vision */}

                    <BentoCard
                        className="xl:col-span-4"
                        delay={0.1}
                        glow="green"
                    >
                        <div className="about-card-icon mb-5 bg-emerald-500/10 text-emerald-400">
                            <Target size={24} />
                        </div>

                        <h3 className="font-display text-xl font-semibold">
                            My Vision
                        </h3>

                        <p className="mt-5 leading-relaxed text-muted">
                            {personalData.about.vision}
                        </p>

                        <div className="mt-6 rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-4">

                            <div className="mb-2 flex items-center gap-2 text-sm text-emerald-400">
                                <Sparkles size={16} />

                                Future Focus
                            </div>

                            <p className="text-sm leading-relaxed text-muted">
                                Building intelligent technology
                                with meaningful real-world impact.
                            </p>

                        </div>
                    </BentoCard>

                    {/* 07 - Current learning */}

                    <BentoCard
                        className="xl:col-span-4"
                        delay={0.15}
                        glow="violet"
                    >
                        <div className="about-card-icon mb-5 bg-violet-500/10 text-violet-400">
                            <BookOpen size={24} />
                        </div>

                        <h3 className="font-display text-xl font-semibold">
                            Currently Exploring
                        </h3>

                        <p className="mt-5 leading-relaxed text-muted">
                            {personalData.about.currentFocus}
                        </p>

                        <div className="mt-6 space-y-3">
                            {[
                                "AI-powered applications",
                                "Modern web architecture",
                                "Software engineering fundamentals",
                            ].map((topic) => (
                                <div
                                    key={topic}
                                    className="flex items-center gap-3"
                                >
                                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />

                                    <span className="text-sm text-muted">
                                        {topic}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </BentoCard>

                    {/* 08 - Developer philosophy */}

                    <BentoCard
                        className="md:col-span-2 xl:col-span-12"
                        delay={0.1}
                        glow="cyan"
                    >
                        <div className="flex flex-col items-center py-5 text-center sm:py-8">

                            <Quote
                                size={34}
                                className="mb-5 text-primary/60"
                            />

                            <p className="mb-4 font-mono text-xs tracking-[0.2em] text-accent">
                                MY DEVELOPMENT PHILOSOPHY
                            </p>

                            <blockquote className="max-w-4xl font-display text-2xl font-medium leading-snug sm:text-3xl lg:text-4xl">
                                &ldquo;{personalData.about.philosophy}&rdquo;
                            </blockquote>

                            <p className="gradient-text mt-6 font-display text-lg font-semibold">
                                {personalData.tagline}
                            </p>

                        </div>
                    </BentoCard>

                </div>

                {/* Opportunities and contact CTA */}

                <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.025] p-6 lg:flex-row lg:items-center">

                    <div>
                        <div className="mb-3 flex items-center gap-2">

                            <span className="h-2 w-2 rounded-full bg-emerald-400" />

                            <span className="text-sm font-medium text-emerald-400">
                                Open to opportunities
                            </span>

                        </div>

                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                            {personalData.about.opportunities.map(
                                (opportunity) => (
                                    <span
                                        key={opportunity}
                                        className="text-sm text-muted"
                                    >
                                        {opportunity}
                                    </span>
                                )
                            )}
                        </div>
                    </div>

                    <a
                        href="#contact"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                    >
                        Let&apos;s Connect

                        <ArrowUpRight size={17} />
                    </a>

                </div>
            </div>
        </section>
    );
}
