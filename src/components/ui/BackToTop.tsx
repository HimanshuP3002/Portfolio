
"use client";

import {
    useState,
    useEffect,
} from "react";

import { usePathname } from "next/navigation";

import {
    motion,
    AnimatePresence,
    useScroll,
    useMotionValueEvent,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import { ArrowUp } from "lucide-react";
import VisuallyHidden from "@/components/ui/VisuallyHidden";

export default function BackToTop() {
    const pathname = usePathname();

    const reducedMotion = usePrefersReducedMotion();

    const [visible, setVisible] = useState(false);

    const {
        scrollY,
        scrollYProgress,
    } = useScroll();

    useMotionValueEvent(
        scrollY,
        "change",
        (latest) => {
            setVisible(latest > 500);
        }
    );

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            setVisible(window.scrollY > 500);
        });

        return () => cancelAnimationFrame(frame);
    }, [pathname]);

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion
                ? "instant"
                : "smooth",
        });

        const main =
            document.getElementById("main-content");

        main?.focus({
            preventScroll: true,
        });
    }

    return (
        <AnimatePresence>

            {visible && (
                <motion.button
                    type="button"
                    onClick={scrollToTop}
                    title="Back to top"
                    initial={
                        reducedMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 20,
                                scale: 0.9,
                            }
                    }
                    animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                    }}
                    exit={{
                        opacity: 0,
                        y: reducedMotion ? 0 : 20,
                    }}
                    transition={{
                        duration: reducedMotion ? 0 : 0.25,
                    }}
                    whileHover={
                        reducedMotion
                            ? undefined
                            : { scale: 1.08 }
                    }
                    whileTap={
                        reducedMotion
                            ? undefined
                            : { scale: 0.94 }
                    }
                    className="back-to-top fixed z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-surface/90 text-foreground backdrop-blur-xl sm:h-14 sm:w-14"
                >

                    <svg
                        aria-hidden="true"
                        viewBox="0 0 56 56"
                        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                    >

                        <circle
                            cx="28"
                            cy="28"
                            r="25"
                            fill="none"
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="2"
                        />

                        <motion.circle
                            cx="28"
                            cy="28"
                            r="25"
                            fill="none"
                            stroke="#60A5FA"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            style={{
                                pathLength: scrollYProgress,
                            }}
                        />

                    </svg>

                    <ArrowUp
                        size={22}
                        aria-hidden="true"
                    />

                    <VisuallyHidden>
                        Scroll back to top
                    </VisuallyHidden>

                </motion.button>
            )}

        </AnimatePresence>
    );
}
