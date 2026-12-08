"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = usePrefersReducedMotion();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="
        pointer-events-none
        fixed inset-x-0 top-0 z-[100]
        h-[3px] origin-left
        bg-gradient-to-r
        from-primary via-secondary to-accent
      "
      style={{
        scaleX: reduceMotion ? scrollYProgress : smoothProgress,
      }}
    />
  );
}
