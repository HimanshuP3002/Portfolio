"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    GitFork,
    ArrowUpRight,
    Menu,
    X,
} from "lucide-react";

import BrandLogo from "@/components/ui/BrandLogo";
import MobileMenu from "@/components/layout/MobileMenu";

import { navigationItems } from "@/config/navigation";
import { mediaQueries } from "@/config/responsive";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setMenuOpen] = useState(false);

    const headerRef = useRef<HTMLElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    const activeSection = useActiveSection();
    const reduceMotion = usePrefersReducedMotion();
    const hydrated = useSyncExternalStore(
        () => () => undefined,
        () => true,
        () => false,
    );

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const desktop = window.matchMedia(mediaQueries.largeDesktop);

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                toggleRef.current?.focus();
            }
        };

        const handlePointerDown = (event: PointerEvent) => {
            if (
                event.target instanceof Node &&
                !headerRef.current?.contains(event.target)
            ) {
                setMenuOpen(false);
            }
        };

        const handleBreakpointChange = () => {
            if (desktop.matches) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("pointerdown", handlePointerDown);
        desktop.addEventListener("change", handleBreakpointChange);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("pointerdown", handlePointerDown);
            desktop.removeEventListener("change", handleBreakpointChange);
        };
    }, [isOpen]);

    return (
        <motion.header
            ref={headerRef}
            initial={{
                opacity: 0,
                y: reduceMotion ? 0 : -30,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: reduceMotion ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="
        fixed inset-x-0 top-4 z-50
        mx-auto w-[calc(100%-2rem)]
        max-w-[1320px]
      "
        >
            <div
                className={cn(
                    "relative flex items-center justify-between",
                    "gap-4 rounded-2xl border px-4 py-3",
                    "backdrop-blur-2xl transition-all duration-300",
                    "sm:px-6",
                    scrolled
                        ? "border-white/10 bg-[#080b14]/90 shadow-2xl"
                        : "border-white/10 bg-white/[0.04]",
                )}
            >
                <BrandLogo variant="flat" className="shrink-0" />

                {/* Desktop navigation */}

                <nav
                    aria-label="Main navigation"
                    className="
            hidden items-center gap-1
            rounded-xl border border-white/5
            bg-black/20 p-1
            xl:flex
          "
                >
                    {navigationItems.map((item) => {
                        const isActive = activeSection === item.id;

                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                aria-current={isActive ? "location" : undefined}
                                className={cn(
                                    "relative rounded-lg px-3 py-2.5",
                                    "text-sm font-medium transition-colors",
                                    isActive ? "text-blue-300" : "text-muted hover:text-white",
                                )}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId={reduceMotion ? undefined : "active-navigation"}
                                        className="
                      absolute inset-0 rounded-lg
                      border border-primary/20
                      bg-primary/10
                    "
                                        transition={{
                                            type: "spring",
                                            stiffness: 350,
                                            damping: 30,
                                        }}
                                    />
                                )}

                                <span className="relative z-10">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop actions */}

                <div className="hidden items-center gap-3 xl:flex">
                    <a
                        href={siteConfig.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit GitHub profile"
                        className="
              flex h-10 w-10 items-center justify-center
              rounded-xl border border-white/10
              bg-white/5 text-muted
              transition-colors
              hover:border-primary/40 hover:text-white
            "
                    >
                        <GitFork size={19} />
                    </a>

                    <Link
                        href="/#contact"
                        className="
              group inline-flex items-center gap-2
              rounded-xl bg-blue-600 px-4 py-3
              text-sm font-semibold text-white
              shadow-[0_0_25px_rgba(59,130,246,0.2)]
              transition-colors hover:bg-blue-500
            "
                    >
                        Let&apos;s Talk
                        <ArrowUpRight
                            size={17}
                            className="
                transition-transform
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
                        />
                    </Link>
                </div>

                {/* Mobile menu toggle */}

                <button
                    ref={toggleRef}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    disabled={!hydrated}
                    onClick={() => setMenuOpen((previous) => !previous)}
                    className="touch-target flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors hover:bg-white/10 xl:hidden"
                >
                    {isOpen ? <X size={23} /> : <Menu size={23} />}
                </button>

                <MobileMenu
                    isOpen={isOpen}
                    activeSection={activeSection}
                    onClose={() => setMenuOpen(false)}
                />
            </div>
        </motion.header>
    );
}
