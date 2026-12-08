
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navigationItems } from "@/config/navigation";

export function useActiveSection() {
    const pathname = usePathname();
    const [activeSection, setActiveSection] =
        useState("home");

    useEffect(() => {
        if (pathname !== "/") return;

        const updateSection = () => {
            const offset = window.innerHeight * 0.3;

            let currentSection = "home";

            for (const item of navigationItems) {
                const section = document.getElementById(item.id);

                if (
                    section &&
                    section.getBoundingClientRect().top <= offset
                ) {
                    currentSection = item.id;
                }
            }

            const atBottom =
                window.scrollY + window.innerHeight >=
                document.documentElement.scrollHeight - 5;

            if (
                atBottom &&
                document.getElementById("contact")
            ) {
                currentSection = "contact";
            }

            setActiveSection(currentSection);
        };

        updateSection();

        window.addEventListener("scroll", updateSection, {
            passive: true,
        });

        window.addEventListener("resize", updateSection);

        return () => {
            window.removeEventListener("scroll", updateSection);
            window.removeEventListener("resize", updateSection);
        };
    }, [pathname]);

    return pathname === "/" ? activeSection : "";
}
