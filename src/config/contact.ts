
import type {
    SocialLink,
    OpportunityType,
} from "@/types/contact";

export const contactConfig = {
    name: "Himanshu Pandey",

    role: "AI & Full Stack Developer",

    location: "Maharashtra, India",

    timezone: "Asia/Kolkata",

    availability: true,

    email: "",

    opportunities: [
        "Internship Opportunities",
        "Freelance Development",
        "Technical Collaborations",
        "Remote Opportunities",
    ],
} as const;

export const opportunityOptions: {
    value: OpportunityType;
    label: string;
}[] = [
        {
            value: "internship",
            label: "Internship Opportunity",
        },
        {
            value: "freelance",
            label: "Freelance Project",
        },
        {
            value: "employment",
            label: "Full-time Opportunity",
        },
        {
            value: "collaboration",
            label: "Technical Collaboration",
        },
        {
            value: "general",
            label: "General Inquiry",
        },
    ];

export const socialLinks: SocialLink[] = [
    {
        id: "github",
        name: "GitHub",
        description: "Explore my repositories",
        url: "https://github.com/HimanshuP3002",
        color: "#F8FAFC",
    },
    {
        id: "linkedin",
        name: "LinkedIn",
        description: "Professional network",
        url: "",
        color: "#60A5FA",
    },
    {
        id: "email",
        name: "Email",
        description: "Start a conversation",
        url: contactConfig.email
            ? `mailto:${contactConfig.email}`
            : "",
        color: "#22D3EE",
    },
    {
        id: "upwork",
        name: "Upwork",
        description: "Freelance services",
        url: "",
        color: "#14A800",
    },
    {
        id: "fiverr",
        name: "Fiverr",
        description: "Development services",
        url: "",
        color: "#1DBF73",
    },
    {
        id: "contra",
        name: "Contra",
        description: "Independent projects",
        url: "",
        color: "#A78BFA",
    },
];
