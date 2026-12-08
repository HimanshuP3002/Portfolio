
import type {
    Project,
    ProjectCategoryItem,
    ProjectStatus,
} from "@/types/projects";

export const projectCategories: ProjectCategoryItem[] = [
    {
        id: "all",
        label: "All Projects",
    },
    {
        id: "ai",
        label: "AI & Machine Learning",
    },
    {
        id: "full-stack",
        label: "Full Stack",
    },
    {
        id: "web",
        label: "Web Applications",
    },
];

export const projectStatuses: Record<
    ProjectStatus,
    { label: string; className: string }
> = {
    completed: {
        label: "Completed",
        className: "text-emerald-400",
    },
    "in-development": {
        label: "In Development",
        className: "text-amber-400",
    },
    prototype: {
        label: "Prototype",
        className: "text-blue-400",
    },
};

export const projects: Project[] = [
    // Project 01 - CAPS

    {
        id: "caps",
        slug: "crime-analysis-and-prediction",
        name: "Crime Analysis & Prediction System",
        shortName: "CAPS",

        tagline: "Data-driven crime analysis",

        description:
            "A machine learning application designed to analyze historical crime data and explore potential crime patterns through predictive analytics.",

        category: "ai",
        status: "prototype",
        featured: true,
        color: "#60A5FA",
        icon: "analytics",

        image: {
            src: "/images/projects/caps.webp",
            alt: "CAPS dashboard mockup showing sample incident trends and categories",
            available: true,
        },

        technologies: [
            {
                id: "python",
                name: "Python",
                color: "#3776AB",
            },
            {
                id: "django",
                name: "Django",
                color: "#44B78B",
            },
            {
                id: "mongodb",
                name: "MongoDB",
                color: "#47A248",
            },
            {
                id: "scikitlearn",
                name: "Scikit-learn",
                color: "#F7931E",
            },
            {
                id: "bootstrap",
                name: "Bootstrap",
                color: "#7952B3",
            },
        ],

        features: [
            "Historical crime data analysis",
            "Machine learning predictions",
            "Location and time-based analysis",
            "Data visualization",
        ],

        links: {
            github:
                "https://github.com/HimanshuP3002/crime-analysis-project",
        },

        caseStudy: {
            available: true,

            overview:
                "An exploratory application combining machine learning and web development for crime data analysis.",

            problem:
                "Historical crime datasets can be difficult to interpret without structured analytical tools.",

            solution:
                "A web-based interface integrating data analysis and predictive modeling to explore historical crime patterns.",
        },
    },

    // Project 02 - PrepWise

    {
        id: "prepwise",
        slug: "prepwise",
        name: "PrepWise",
        shortName: "PW",

        tagline: "Smarter meal planning",

        description:
            "A meal planning and attendance management application designed to help messes and hostels organize food preparation and reduce unnecessary food waste.",

        category: "full-stack",
        status: "prototype",
        featured: true,
        color: "#34D399",
        icon: "food",

        image: {
            src: "/images/projects/prepwise.webp",
            alt: "PrepWise dashboard mockup showing meal plans and attendance",
            available: true,
        },

        technologies: [
            {
                id: "nodejs",
                name: "Node.js",
                color: "#339933",
            },
            {
                id: "express",
                name: "Express.js",
                color: "#E2E8F0",
            },
            {
                id: "mongodb",
                name: "MongoDB",
                color: "#47A248",
            },
            {
                id: "javascript",
                name: "JavaScript",
                color: "#F7DF1E",
            },
        ],

        features: [
            "Meal attendance management",
            "Food preparation planning",
            "Database-driven operations",
            "Mess and hostel management",
        ],

        links: {
            github:
                "https://github.com/HimanshuP3002/PrepWise",
        },

        caseStudy: {
            available: true,

            overview:
                "A full stack application exploring more efficient meal planning for institutional dining.",

            problem:
                "Uncertain meal attendance can make food preparation difficult and contribute to unnecessary waste.",

            solution:
                "A centralized application for organizing meal attendance and supporting food preparation decisions.",
        },
    },

    // Project 03 - RePlate

    {
        id: "replate",
        slug: "replate",
        name: "RePlate",
        shortName: "RP",

        tagline: "Transforming food waste into value",

        description:
            "A food surplus platform designed to connect restaurants, consumers and community organizations through surplus food listings, pickup and donation workflows.",

        category: "full-stack",
        status: "prototype",
        featured: true,
        color: "#FBBF24",
        icon: "leaf",

        image: {
            src: "/images/projects/replate.webp",
            alt: "RePlate marketplace mockup showing surplus food listings",
            available: true,
        },

        technologies: [
            {
                id: "nextjs",
                name: "Next.js",
                color: "#FFFFFF",
            },
            {
                id: "react",
                name: "React",
                color: "#61DAFB",
            },
            {
                id: "typescript",
                name: "TypeScript",
                color: "#3178C6",
            },
            {
                id: "postgresql",
                name: "PostgreSQL",
                color: "#60A5FA",
            },
        ],

        features: [
            "Surplus food listings",
            "Consumer pickup workflows",
            "Food donation coordination",
            "Partner moderation",
        ],

        links: {
            github:
                "https://github.com/HimanshuP3002/RePlate",
        },

        caseStudy: {
            available: true,

            overview:
                "A food waste-to-value platform exploring practical ways to redistribute surplus food.",

            problem:
                "Surplus food from businesses may remain unused while consumers and community organizations need affordable food options.",

            solution:
                "A digital platform connecting food providers with consumers and donation partners.",
        },
    },

    // Project 04 - FeelBack

    {
        id: "feelback",
        slug: "feelback",
        name: "FeelBack",
        shortName: "FB",

        tagline: "Understanding feedback through AI",

        description:
            "A sentiment analysis application that processes student feedback and categorizes textual responses into positive, negative and neutral sentiments.",

        category: "ai",
        status: "prototype",
        featured: true,
        color: "#A78BFA",
        icon: "feedback",

        image: {
            src: "/images/projects/feelback.webp",
            alt: "FeelBack dashboard mockup showing positive, neutral and negative feedback",
            available: true,
        },

        technologies: [
            {
                id: "python",
                name: "Python",
                color: "#3776AB",
            },
            {
                id: "streamlit",
                name: "Streamlit",
                color: "#FF4B4B",
            },
            {
                id: "textblob",
                name: "TextBlob",
                color: "#A78BFA",
            },
        ],

        features: [
            "Text sentiment analysis",
            "Feedback classification",
            "Natural language processing",
            "Interactive analysis interface",
        ],

        links: {
            github:
                "https://github.com/HimanshuP3002/FeelBack",
        },

        caseStudy: {
            available: true,

            overview:
                "A natural language processing application for exploring student feedback sentiment.",

            problem:
                "Manually reviewing large collections of textual feedback can be time-consuming.",

            solution:
                "A sentiment analysis interface that automatically categorizes feedback into understandable sentiment groups.",
        },
    },
];

export function getProjectBySlug(slug: string) {
    return projects.find(
        (project) => project.slug === slug
    );
}

export function getFeaturedProjects() {
    return projects.filter(
        (project) => project.featured
    );
}
