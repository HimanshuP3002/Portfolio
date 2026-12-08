import { personalData } from "@/data/personal";
import { navigationItems } from "@/config/navigation";

export const footerConfig = {
    tagline: personalData.tagline,
    description: personalData.introduction,
    country: personalData.location.country,
    version: "2.0",
    resume: {
        available: true,
        url: "/documents/resume.pdf",
        fileName: "Himanshu-Pandey-Resume.pdf",
    },
} as const;

interface FooterLink {
    label: string;
    href: string;
    external?: boolean;
}

export const footerNavigation: { title: string; links: FooterLink[] }[] = [
    {
        title: "Portfolio",
        links: navigationItems.filter(({ id }) =>
            ["home", "about", "skills", "journey"].includes(id)
        ),
    },
    {
        title: "Explore",
        links: [
            ...navigationItems.filter(({ id }) => ["services", "projects"].includes(id)),
            { label: "Certifications", href: "/#certifications" },
        ],
    },
    {
        title: "Connect",
        links: [
            ...navigationItems.filter(({ id }) => id === "contact"),
            { label: "GitHub", href: personalData.github, external: true },
        ],
    },
];

export const footerTechnologies = [
    { id: "nextjs", name: "Next.js", url: "https://nextjs.org/", color: "#F8FAFC" },
    { id: "typescript", name: "TypeScript", url: "https://www.typescriptlang.org/", color: "#60A5FA" },
    { id: "tailwind", name: "Tailwind CSS", url: "https://tailwindcss.com/", color: "#38BDF8" },
    { id: "threejs", name: "Three.js", url: "https://threejs.org/", color: "#F8FAFC" },
    { id: "motion", name: "Motion", url: "https://motion.dev/", color: "#FACC15" },
];
