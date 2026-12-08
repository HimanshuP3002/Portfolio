"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, BrainCircuit, Code2, Cpu, GitFork, Sparkles } from "lucide-react";

import { personalData } from "@/data/personal";
import HeroSceneWrapper from "@/components/three/scenes/HeroSceneWrapper";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const expertise = [
    { icon: BrainCircuit, label: "AI systems", detail: "Intelligent by design" },
    { icon: Code2, label: "Full stack", detail: "Built end to end" },
    { icon: Cpu, label: "Engineering", detail: "Made to scale" },
];

export default function Hero() {
    const reducedMotion = usePrefersReducedMotion();
    const interactiveScene = useMediaQuery("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    const entrance = (delay: number) => ({
        initial: { opacity: 0, y: reducedMotion ? 0 : 22 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
    });

    return (
        <section id="home" className="hero-shell relative isolate overflow-hidden">
            <div aria-hidden="true" className="hero-noise absolute inset-0 -z-10" />
            <div aria-hidden="true" className="hero-grid absolute inset-0 -z-20" />
            <div aria-hidden="true" className="hero-orb hero-orb-one" />
            <div aria-hidden="true" className="hero-orb hero-orb-two" />

            <div className="container-custom relative z-10 flex min-h-svh flex-col pt-28 sm:pt-32">
                <div className="grid flex-1 items-center gap-2 pb-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-0 lg:pb-4">
                    <div className="relative z-20 pt-6 lg:py-16">
                        <motion.div {...entrance(0)} className="hero-status">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-50" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
                            </span>
                            <span>{personalData.availability}</span>
                            <span className="h-3 w-px bg-white/15" />
                            <span className="hidden text-white/45 sm:inline">India · UTC+5:30</span>
                        </motion.div>

                        <motion.p {...entrance(0.08)} className="mt-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.32em] text-cyan-200/70 sm:text-xs">
                            <Sparkles size={14} /> Independent creative developer
                        </motion.p>

                        <motion.h1 {...entrance(0.16)} className="hero-title mt-4 font-display font-semibold">
                            I build digital
                            <span className="hero-title-accent block">intelligence.</span>
                        </motion.h1>

                        <motion.p {...entrance(0.24)} className="mt-6 max-w-[36rem] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                            {personalData.introduction} Thoughtfully engineered by {personalData.fullName}.
                        </motion.p>

                        <motion.div {...entrance(0.32)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <a href="#projects" className="hero-primary group">
                                <span>Explore selected work</span>
                                <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>
                            <a href="#contact" className="hero-secondary">Start a conversation</a>
                            <a href={personalData.github} target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile" className="hero-icon-button">
                                <GitFork size={19} />
                            </a>
                        </motion.div>

                        <motion.div {...entrance(0.4)} className="mt-10 flex items-center gap-4">
                            <div className="h-px w-12 bg-cyan-300/50" />
                            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-white/40 sm:text-[10px]">Design · Develop · Innovate</p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: reducedMotion ? 0 : 1.15, delay: reducedMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="hero-visual relative min-w-0"
                    >
                        <div aria-hidden="true" className="hero-visual-halo" />
                        <div aria-hidden="true" className="hero-ring hero-ring-one" />
                        <div aria-hidden="true" className="hero-ring hero-ring-two" />
                        <div className="absolute inset-0"><HeroSceneWrapper interactive={interactiveScene} /></div>
                        <div aria-hidden="true" className="hero-telemetry left-0 top-[18%] hidden xl:block"><span>CORE / 01</span><strong>NEURAL STUDIO</strong></div>
                        <div aria-hidden="true" className="hero-telemetry bottom-[14%] right-0 hidden text-right xl:block"><span>REAL-TIME / 60 FPS</span><strong>INTERACTIVE SYSTEM</strong></div>
                    </motion.div>
                </div>

                <motion.div {...entrance(0.52)} className="hero-expertise">
                    {expertise.map(({ icon: Icon, label, detail }, index) => (
                        <div key={label} className="hero-expertise-item">
                            <span className="font-mono text-[9px] text-white/30">0{index + 1}</span>
                            <Icon size={18} className="text-cyan-200" />
                            <div><strong>{label}</strong><span>{detail}</span></div>
                        </div>
                    ))}
                    <a href="#about" className="hero-scroll">
                        <span>Discover more</span>
                        <motion.span animate={reducedMotion ? undefined : { y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }}><ArrowDown size={16} /></motion.span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
