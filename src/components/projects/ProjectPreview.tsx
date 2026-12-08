
"use client";

import { useState } from "react";
import Image from "next/image";

import {
    ChartNoAxesCombined,
    Utensils,
    Leaf,
    MessageSquare,
    Code2,
    ArrowUpRight,
} from "lucide-react";

import type { Project } from "@/types/projects";

const projectIcons = {
    analytics: ChartNoAxesCombined,
    food: Utensils,
    leaf: Leaf,
    feedback: MessageSquare,
    code: Code2,
};

interface ProjectPreviewProps {
    project: Project;
    eager?: boolean;
}

export default function ProjectPreview({
    project,
    eager = false,
}: ProjectPreviewProps) {
    const [imageError, setImageError] = useState(false);

    const Icon = projectIcons[project.icon];

    const showImage =
        project.image.available && !imageError;

    return (
        <div className="overflow-hidden rounded-t-[24px] border-b border-white/10">

            {/* Browser toolbar */}

            <div className="flex items-center justify-between gap-3 border-b border-white/5 bg-[#101827] px-4 py-3">

                <div
                    aria-hidden="true"
                    className="flex items-center gap-1.5"
                >
                    <span className="h-2 w-2 rounded-full bg-red-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                </div>

                <span className="truncate font-mono text-[10px] text-muted">
                    {project.slug}
                </span>

                <ArrowUpRight
                    size={13}
                    className="shrink-0 text-muted"
                    aria-hidden="true"
                />

            </div>

            {/* Screenshot container */}

            <div
                className="relative aspect-[16/10] overflow-hidden"
                style={{
                    background: `radial-gradient(
            ellipse at center,
            ${project.color}18,
            #080B14 75%
          )`,
                }}
            >

                {showImage ? (
                    <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        loading={eager ? "eager" : "lazy"}
                        sizes="(max-width: 768px) 90vw, 600px"
                        onError={() => setImageError(true)}
                        className="object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                ) : (
                    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden">

                        <div
                            aria-hidden="true"
                            className="grid-background absolute inset-0 opacity-40"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute h-48 w-48 rounded-full border"
                            style={{
                                borderColor: `${project.color}15`,
                            }}
                        />

                        <div
                            aria-hidden="true"
                            className="absolute h-36 w-36 rounded-full border border-dashed"
                            style={{
                                borderColor: `${project.color}25`,
                            }}
                        />

                        <div
                            className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border"
                            style={{
                                color: project.color,
                                backgroundColor: `${project.color}12`,
                                borderColor: `${project.color}35`,
                                boxShadow: `0 0 50px ${project.color}15`,
                            }}
                        >
                            <Icon
                                size={38}
                                strokeWidth={1.5}
                                aria-hidden="true"
                            />
                        </div>

                        <h3
                            className="relative font-display text-3xl font-bold"
                            style={{ color: project.color }}
                        >
                            {project.shortName}
                        </h3>

                        <span className="relative mt-3 font-mono text-[10px] uppercase tracking-widest text-muted">
                            Project preview
                        </span>

                    </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/30 via-transparent to-transparent" />

            </div>
        </div>
    );
}
