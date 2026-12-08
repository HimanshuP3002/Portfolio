
"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface BentoCardProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    glow?: "blue" | "violet" | "cyan" | "green" | "none";
}

const glowStyles = {
    blue: "bg-blue-500/10",
    violet: "bg-violet-500/10",
    cyan: "bg-cyan-500/10",
    green: "bg-emerald-500/10",
    none: "bg-transparent",
};

export default function BentoCard({
    children,
    className,
    delay = 0,
    glow = "blue",
}: BentoCardProps) {
    const reducedMotion = usePrefersReducedMotion();

    return (
        <motion.article
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: 24 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
                "group relative isolate min-w-0 overflow-hidden",
                "rounded-2xl sm:rounded-[24px] border border-white/[0.08]",
                "bg-surface/70 p-4 sm:p-6 lg:p-8",
                "backdrop-blur-xl",
                "transition-colors duration-300",
                "hover:border-primary/30",
                className
            )}
        >
            {/* Ambient corner lighting */}

            <div
                aria-hidden="true"
                className={cn(
                    "pointer-events-none absolute -right-20 -top-20",
                    "h-48 w-48 rounded-full blur-[80px]",
                    "transition-opacity duration-500",
                    "opacity-60 group-hover:opacity-100",
                    glowStyles[glow]
                )}
            />

            {/* Subtle top border highlight */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white/15 to-transparent"
            />

            <div className="relative z-10 h-full">
                {children}
            </div>
        </motion.article>
    );
}
