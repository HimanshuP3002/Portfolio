"use client";

import Link from "next/link";

import {
    motion,
    AnimatePresence,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    ArrowUpRight,
    GitFork,
} from "lucide-react";

import { navigationItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
    isOpen: boolean;
    activeSection: string;
    onClose: () => void;
}

export default function MobileMenu({
    isOpen,
    activeSection,
    onClose,
}: MobileMenuProps) {
    const reduceMotion = usePrefersReducedMotion();

    return (
        <div
            id="mobile-navigation"
            inert={!isOpen}
            className="absolute inset-x-0 top-[calc(100%+12px)] xl:hidden"
        >
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: reduceMotion ? 0 : -10,
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{
                            opacity: 0,
                            y: reduceMotion ? 0 : -10,
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.25,
                        }}
                        className="
                max-h-[min(75dvh,calc(100dvh-7rem))] overflow-y-auto overscroll-contain
                rounded-3xl border border-white/10
                bg-[#0d1422]/95 p-4
                shadow-2xl backdrop-blur-2xl
              "
                    >
                        <nav aria-label="Mobile navigation">
                            <div className="flex flex-col gap-2">
                                {navigationItems.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{
                                            opacity: 0,
                                            x: reduceMotion ? 0 : -12,
                                        }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            delay: reduceMotion ? 0 : index * 0.04,
                                            duration: reduceMotion ? 0 : 0.2,
                                        }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={onClose}
                                            aria-current={
                                                activeSection === item.id ? "location" : undefined
                                            }
                                            className={cn(
                                                "flex items-center justify-between",
                                                "rounded-xl px-5 py-4",
                                                "font-display text-lg",
                                                "transition-colors",
                                                activeSection === item.id
                                                    ? "bg-primary/10 text-blue-300"
                                                    : "text-muted hover:bg-white/5 hover:text-white",
                                            )}
                                        >
                                            <span>{item.label}</span>

                                            <ArrowUpRight size={17} />
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </nav>

                        <div className="mt-4 border-t border-white/10 pt-4">
                            <a
                                href={siteConfig.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                    flex items-center justify-center gap-3
                    rounded-xl border border-white/10
                    bg-white/5 px-5 py-4
                    text-sm font-medium
                    transition-colors hover:bg-white/10"
                            >
                                <GitFork size={19} />
                                Explore GitHub
                                <ArrowUpRight size={15} />
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
