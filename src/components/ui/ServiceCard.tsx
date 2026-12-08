
"use client";

import { useState } from "react";

import {
    motion,
    AnimatePresence,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    BrainCircuit,
    Layers3,
    Server,
    Database,
    Workflow,
    Cloud,
    ArrowUpRight,
    Check,
    ChevronDown,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/services";

const serviceIcons = {
    brain: BrainCircuit,
    layers: Layers3,
    server: Server,
    database: Database,
    workflow: Workflow,
    cloud: Cloud,
};

interface ServiceCardProps {
    service: Service;
    index: number;
}

export default function ServiceCard({
    service,
    index,
}: ServiceCardProps) {
    const [expanded, setExpanded] = useState(false);

    const reducedMotion = usePrefersReducedMotion();

    const Icon = serviceIcons[service.icon];

    const detailsId = `service-details-${service.id}`;

    return (
        <BentoCard
            delay={index * 0.05}
            glow="none"
            className="service-card h-full"
        >
            <div className="flex h-full flex-col">

                {/* Decorative ambient lighting */}

                <div
                    aria-hidden="true"
                    className="
            pointer-events-none absolute
            -right-16 -top-16 h-48 w-48
            rounded-full opacity-10
            blur-[70px] transition-opacity
            duration-500 group-hover:opacity-25
          "
                    style={{
                        backgroundColor: service.color,
                    }}
                />

                {/* Card header */}

                <div className="mb-7 flex items-start justify-between">

                    {/* Dimensional service icon */}

                    <motion.div
                        whileHover={
                            reducedMotion
                                ? undefined
                                : {
                                    rotate: -5,
                                    scale: 1.08,
                                }
                        }
                        transition={{ duration: 0.25 }}
                        className="
              relative flex h-[72px] w-[72px]
              shrink-0 items-center justify-center
              rounded-[20px] border
            "
                        style={{
                            color: service.color,
                            background: `linear-gradient(
                145deg,
                ${service.color}22,
                ${service.color}05
              )`,
                            borderColor: `${service.color}35`,
                            boxShadow: `
                inset 0 1px 0 ${service.color}25,
                0 8px 24px ${service.color}10
              `,
                        }}
                    >
                        <Icon
                            size={32}
                            strokeWidth={1.6}
                            aria-hidden="true"
                        />
                    </motion.div>

                    <span
                        aria-hidden="true"
                        className="
              font-display text-4xl
              font-bold text-white/[0.06]
            "
                    >
                        {service.number}
                    </span>

                </div>

                {/* Service category */}

                <p
                    className="
            mb-3 font-mono text-[10px]
            tracking-[0.18em]
          "
                    style={{ color: service.color }}
                >
                    {service.category}
                </p>

                {/* Service title */}

                <h3 className="font-display text-xl font-semibold sm:text-2xl">
                    {service.title}
                </h3>

                {/* Service description */}

                <p className="mt-4 text-sm leading-relaxed text-muted">
                    {service.description}
                </p>

                {/* Technology tags */}

                <div className="mb-6 mt-6 flex flex-wrap gap-2">

                    {service.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="
                rounded-lg border border-white/[0.07]
                bg-white/[0.035] px-2.5 py-1.5
                text-[11px] text-muted
              "
                        >
                            {technology}
                        </span>
                    ))}

                </div>

                {/* Expandable details */}

                <div className="mt-auto">

                    <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={detailsId}
                        onClick={() => setExpanded(!expanded)}
                        className="
              flex w-full items-center justify-between
              gap-3 border-t border-white/10
              py-4 text-left text-sm font-medium
              transition-colors hover:text-primary
            "
                    >
                        <span>
                            {expanded
                                ? "Hide capabilities"
                                : "Explore capabilities"}
                        </span>

                        <ChevronDown
                            size={17}
                            className={cn(
                                "shrink-0 transition-transform duration-300",
                                expanded && "rotate-180"
                            )}
                        />
                    </button>

                    <div id={detailsId}>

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
                                        duration: reducedMotion ? 0 : 0.3,
                                    }}
                                    className="overflow-hidden"
                                >
                                    <div className="space-y-3 pb-5 pt-2">

                                        {service.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="flex items-start gap-3"
                                            >
                                                <Check
                                                    size={16}
                                                    className="mt-0.5 shrink-0"
                                                    style={{
                                                        color: service.color,
                                                    }}
                                                />

                                                <span className="text-sm leading-relaxed text-muted">
                                                    {feature}
                                                </span>
                                            </div>
                                        ))}

                                    </div>
                                </motion.div>
                            )}

                        </AnimatePresence>

                    </div>

                    {/* Contact CTA */}

                    <a
                        href="#contact"
                        className="
              flex items-center justify-between
              gap-3 rounded-xl border
              border-white/[0.08] bg-white/[0.025]
              px-4 py-3 text-sm font-medium
              transition-colors hover:bg-white/[0.06]
            "
                        style={{ color: service.color }}
                    >
                        Discuss a Project

                        <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                        />
                    </a>

                </div>
            </div>
        </BentoCard>
    );
}
