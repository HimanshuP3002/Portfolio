
"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    label: string;
    title: string;
    highlight?: string;
    description?: string;
    align?: "left" | "center";
    className?: string;
    headingId?: string;
}

export default function SectionHeading({
    label,
    title,
    highlight,
    description,
    align = "left",
    className,
    headingId,
}: SectionHeadingProps) {
    const reducedMotion = usePrefersReducedMotion();

    return (
        <motion.div
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: reducedMotion ? 0 : 0.6,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
                "mb-8 sm:mb-12 lg:mb-16",
                align === "center" && "text-center",
                className
            )}
        >
            <div
                className={cn(
                    "mb-5 flex items-center gap-3",
                    align === "center" && "justify-center"
                )}
            >
                <span className="h-px w-8 bg-accent" />

                <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {label}
                </span>
            </div>

            <h2
                id={headingId}
                className="fluid-section-title font-display font-semibold"
            >
                {title}

                {highlight && (
                    <span className="gradient-text">
                        {" "}{highlight}
                    </span>
                )}
            </h2>

            {description && (
                <p
                    className={cn(
                        "mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base lg:text-lg",
                        align === "center" && "mx-auto"
                    )}
                >
                    {description}
                </p>
            )}
        </motion.div>
    );
}
