
import type {
    JourneyMilestone,
    JourneyCategoryItem,
    JourneyStatus,
} from "@/types/journey";

export const journeyCategories: JourneyCategoryItem[] = [
    { id: "all", label: "All Milestones" },
    { id: "education", label: "Education" },
    { id: "development", label: "Development" },
    { id: "achievement", label: "Achievements" },
    { id: "future", label: "Future Goals" },
];

export const journeyStatuses: Record<
    JourneyStatus,
    { label: string; className: string }
> = {
    completed: {
        label: "Milestone",
        className: "text-emerald-400",
    },

    current: {
        label: "In Progress",
        className: "text-cyan-400",
    },

    planned: {
        label: "Planned",
        className: "text-violet-400",
    },
};

export const educationProfile = {
    degree: "Diploma in Computer Engineering",

    institution: "Government Polytechnic, Amravati",

    location: "Maharashtra, India",

    expectedGraduation: 2027,

    status: "Currently Pursuing",

    description:
        "Developing a foundation in computer engineering, programming, software development and emerging technologies.",

    academicFocus: [
        "Programming Fundamentals",
        "Database Management",
        "Software Engineering",
        "Computer Systems",
        "Web Development",
        "Problem Solving",
    ],
} as const;

export const journeyMilestones: JourneyMilestone[] = [
    {
        id: "computer-engineering",

        title: "Computer Engineering Education",

        subtitle: "Government Polytechnic, Amravati",

        period: "Academic Journey",

        category: "education",

        status: "current",

        icon: "education",

        color: "#60A5FA",

        description:
            "Building academic and technical foundations through diploma-level computer engineering education.",

        highlights: [
            "Computer engineering fundamentals",
            "Programming and problem solving",
            "Database management concepts",
            "Software development principles",
        ],

        technologies: [
            "C++",
            "Java",
            "Python",
            "DBMS",
        ],
    },

    {
        id: "innovision-2024",

        title: "Innovision 2024",

        subtitle: "State Level Project Competition",

        period: "2024",

        category: "achievement",

        status: "completed",

        icon: "achievement",

        color: "#FBBF24",

        description:
            "Participation in a state-level project competition as part of my technical and academic development journey.",

        highlights: [
            "Project presentation",
            "Technical innovation",
            "Practical problem solving",
            "Learning through competition",
        ],
    },

    {
        id: "full-stack-development",

        title: "Full Stack Development Journey",

        subtitle: "Practical Application Development",

        period: "Development Journey",

        category: "development",

        status: "current",

        icon: "code",

        color: "#A78BFA",

        description:
            "Exploring frontend and backend technologies through practical projects and database-driven web applications.",

        highlights: [
            "Responsive web interfaces",
            "Backend application development",
            "Database integration",
            "Version control and deployment",
        ],

        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Django",
            "Node.js",
            "MongoDB",
            "Next.js",
        ],
    },

    {
        id: "artificial-intelligence",

        title: "Artificial Intelligence & Machine Learning",

        subtitle: "Intelligent Software Development",

        period: "Current Focus",

        category: "development",

        status: "current",

        icon: "ai",

        color: "#22D3EE",

        description:
            "Exploring machine learning, natural language processing and the integration of intelligent features into software applications.",

        highlights: [
            "Machine learning fundamentals",
            "Data analysis",
            "Natural language processing",
            "AI-powered application development",
        ],

        technologies: [
            "Python",
            "Scikit-learn",
            "Streamlit",
            "TextBlob",
        ],
    },

    {
        id: "diploma-graduation",

        title: "Diploma Graduation",

        subtitle: "Computer Engineering",

        period: "2027 / Expected",

        category: "education",

        status: "planned",

        icon: "education",

        color: "#34D399",

        description:
            "Expected completion of my diploma in computer engineering and preparation for the next stage of higher education.",

        highlights: [
            "Complete academic requirements",
            "Strengthen technical foundations",
            "Expand practical project portfolio",
            "Prepare for higher education",
        ],
    },

    {
        id: "higher-education",

        title: "Bachelor of Technology",

        subtitle: "Higher Education Goal",

        period: "After Diploma",

        category: "future",

        status: "planned",

        icon: "rocket",

        color: "#A78BFA",

        description:
            "Pursue further engineering education through a suitable lateral-entry B.Tech pathway, subject to admission eligibility.",

        highlights: [
            "Advanced computer science concepts",
            "Data structures and algorithms",
            "Artificial intelligence specialization",
            "Advanced software engineering",
        ],
    },

    {
        id: "professional-career",

        title: "Professional Software Engineering Career",

        subtitle: "Long-Term Career Vision",

        period: "Future Goal",

        category: "future",

        status: "planned",

        icon: "target",

        color: "#60A5FA",

        description:
            "Grow into a capable software engineer focused on building intelligent, reliable and meaningful technology solutions.",

        highlights: [
            "Industry experience",
            "AI and full stack engineering",
            "Open-source contributions",
            "Continuous professional development",
        ],
    },
];

export const careerFocus = {
    current: [
        "Artificial Intelligence",
        "Full Stack Development",
        "Software Engineering",
        "Data Structures & Algorithms",
    ],

    opportunities: [
        "Internships",
        "Freelance Development",
        "Open Source",
        "Technical Collaborations",
    ],

    vision:
        "To build intelligent software that solves meaningful problems while continuously growing as an engineer.",
};
