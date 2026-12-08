
import {
    Layers3,
    ArrowDown,
    ArrowRight,
    Workflow,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";

import type {
    ArchitectureNode,
} from "@/types/case-studies";

interface ProjectArchitectureProps {
    architecture: ArchitectureNode[];
    workflow: string[];
}

export default function ProjectArchitecture({
    architecture,
    workflow,
}: ProjectArchitectureProps) {
    return (
        <section
            id="architecture"
            className="scroll-mt-28"
        >
            <div className="mb-8 flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Layers3 size={24} />
                </div>

                <div>
                    <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                        Technical Architecture
                    </h2>

                    <p className="mt-2 text-sm text-muted">
                        High-level application structure
                    </p>
                </div>

            </div>

            <BentoCard glow="blue">

                <div className="flex flex-col gap-3">

                    {architecture.map((node, index) => (
                        <div key={node.title}>

                            <div
                                className="relative overflow-hidden rounded-2xl border p-5 sm:p-6"
                                style={{
                                    backgroundColor: `${node.color}08`,
                                    borderColor: `${node.color}30`,
                                }}
                            >
                                <div className="flex items-start gap-4">

                                    <span
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-sm"
                                        style={{
                                            color: node.color,
                                            borderColor: `${node.color}30`,
                                            backgroundColor: `${node.color}12`,
                                        }}
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <div className="min-w-0">

                                        <h3
                                            className="font-display text-lg font-semibold"
                                            style={{ color: node.color }}
                                        >
                                            {node.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-relaxed text-muted">
                                            {node.description}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-2">

                                            {node.technologies.map((technology) => (
                                                <span
                                                    key={technology}
                                                    className="rounded-lg border border-white/10 bg-background/50 px-3 py-1.5 text-xs text-muted"
                                                >
                                                    {technology}
                                                </span>
                                            ))}

                                        </div>
                                    </div>
                                </div>
                            </div>

                            {index < architecture.length - 1 && (
                                <div className="flex justify-center pt-3">
                                    <ArrowDown
                                        size={20}
                                        className="text-muted"
                                        aria-hidden="true"
                                    />
                                </div>
                            )}

                        </div>
                    ))}

                </div>
            </BentoCard>

            {/* Application workflow */}

            <div className="mt-10">

                <div className="mb-6 flex items-center gap-3">

                    <Workflow
                        size={24}
                        className="text-accent"
                    />

                    <h3 className="font-display text-xl font-semibold">
                        Application Workflow
                    </h3>

                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

                    {workflow.map((step, index) => (
                        <div
                            key={step}
                            className="relative rounded-2xl border border-white/10 bg-surface/60 p-5"
                        >
                            <span className="font-mono text-xs text-accent">
                                STEP {String(index + 1).padStart(2, "0")}
                            </span>

                            <p className="mt-4 text-sm leading-relaxed">
                                {step}
                            </p>

                            {index < workflow.length - 1 && (
                                <ArrowRight
                                    size={15}
                                    aria-hidden="true"
                                    className="absolute right-3 top-5 text-muted"
                                />
                            )}
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
