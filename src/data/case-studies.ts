
import type {
    ProjectCaseStudyData,
} from "@/types/case-studies";

export const caseStudies: ProjectCaseStudyData[] = [
    // CAPS

    {
        projectId: "caps",

        objective:
            "Explore how historical crime data and machine learning can be combined within a web application to support structured data analysis.",

        architecture: [
            {
                title: "Presentation Layer",
                description:
                    "Web interfaces for displaying analytical information and accepting user inputs.",
                technologies: ["HTML", "CSS", "Bootstrap"],
                color: "#60A5FA",
            },
            {
                title: "Application Layer",
                description:
                    "Backend request handling and application logic.",
                technologies: ["Python", "Django"],
                color: "#A78BFA",
            },
            {
                title: "Intelligence Layer",
                description:
                    "Machine learning and historical data analysis.",
                technologies: ["Scikit-learn", "Python"],
                color: "#22D3EE",
            },
            {
                title: "Data Layer",
                description:
                    "Storage and retrieval of application data.",
                technologies: ["MongoDB"],
                color: "#34D399",
            },
        ],

        workflow: [
            "Collect historical crime data",
            "Prepare and process datasets",
            "Apply machine learning techniques",
            "Present analytical information",
        ],

        challenges: [
            {
                title: "Data Quality",
                description:
                    "Historical datasets may contain missing, inconsistent or incomplete information.",
            },
            {
                title: "Model Integration",
                description:
                    "Connecting machine learning functionality with a web application requires structured data handling.",
            },
            {
                title: "Responsible Interpretation",
                description:
                    "Predictions must be interpreted carefully because historical data may reflect bias and uncertainty.",
            },
        ],

        learningOutcomes: [
            "Machine learning application development",
            "Data preprocessing fundamentals",
            "Django and machine learning integration",
            "Database-driven application architecture",
        ],

        futureImprovements: [
            "More comprehensive model evaluation",
            "Improved data visualization",
            "Bias and uncertainty assessment",
            "Expanded dataset validation",
        ],

        screenshots: [
            {
                src: "/images/projects/caps.webp",
                alt: "CAPS dashboard mockup showing sample incident trends and categories",
                caption: "Incident analysis dashboard mockup",
                available: true,
            },
            {
                src: "/images/projects/caps/prediction.webp",
                alt: "CAPS prediction interface mockup with a sample incident forecast chart",
                caption: "Prediction interface mockup",
                available: true,
            },
        ],
    },

    // PrepWise

    {
        projectId: "prepwise",

        objective:
            "Explore a digital approach to meal attendance and food preparation planning for messes and hostels.",

        architecture: [
            {
                title: "User Interface",
                description:
                    "Web interfaces for interacting with meal planning and attendance functionality.",
                technologies: ["HTML", "CSS", "JavaScript"],
                color: "#60A5FA",
            },
            {
                title: "Application Server",
                description:
                    "Server-side request handling and application functionality.",
                technologies: ["Node.js", "Express.js"],
                color: "#A78BFA",
            },
            {
                title: "Data Management",
                description:
                    "Storage and management of application records.",
                technologies: ["MongoDB", "Mongoose"],
                color: "#34D399",
            },
        ],

        workflow: [
            "Collect meal attendance information",
            "Process application records",
            "Organize meal preparation information",
            "Present planning information",
        ],

        challenges: [
            {
                title: "Attendance Accuracy",
                description:
                    "Meal planning depends on reliable and timely attendance information.",
            },
            {
                title: "Data Organization",
                description:
                    "Meal and user records require consistent data structures.",
            },
            {
                title: "User Experience",
                description:
                    "The interface should make everyday meal management simple.",
            },
        ],

        learningOutcomes: [
            "Node.js backend development",
            "Express.js application architecture",
            "MongoDB integration",
            "Full stack development workflows",
        ],

        futureImprovements: [
            "Advanced meal planning analytics",
            "Notification functionality",
            "Improved reporting tools",
            "Enhanced mobile experience",
        ],

        screenshots: [
            {
                src: "/images/projects/prepwise.webp",
                alt: "PrepWise dashboard mockup showing meal plans and attendance",
                caption: "Meal planning dashboard mockup",
                available: true,
            },
            {
                src: "/images/projects/prepwise/attendance.webp",
                alt: "PrepWise attendance interface",
                caption: "Attendance management",
                available: false,
            },
        ],
    },

    // RePlate

    {
        projectId: "replate",

        objective:
            "Explore how a digital platform can connect food providers, consumers and community organizations to support surplus food redistribution.",

        architecture: [
            {
                title: "Presentation Layer",
                description:
                    "Interactive interfaces for browsing and managing food listings.",
                technologies: ["React", "TypeScript"],
                color: "#60A5FA",
            },
            {
                title: "Application Layer",
                description:
                    "Application routing and full stack functionality.",
                technologies: ["Next.js"],
                color: "#A78BFA",
            },
            {
                title: "Data Layer",
                description:
                    "Relational storage for application information.",
                technologies: ["PostgreSQL"],
                color: "#34D399",
            },
        ],

        workflow: [
            "Create surplus food listings",
            "Discover available food",
            "Coordinate pickup or donation",
            "Manage redistribution records",
        ],

        challenges: [
            {
                title: "Food Availability",
                description:
                    "Surplus food availability can change quickly and requires timely information.",
            },
            {
                title: "Coordination",
                description:
                    "Providers, consumers and donation partners have different requirements.",
            },
            {
                title: "Platform Trust",
                description:
                    "Food safety, accurate listings and responsible moderation are important considerations.",
            },
        ],

        learningOutcomes: [
            "Next.js full stack architecture",
            "TypeScript application development",
            "Relational database concepts",
            "Designing multi-user platforms",
        ],

        futureImprovements: [
            "Location-based food discovery",
            "Improved partner verification",
            "Food safety information",
            "Redistribution impact reporting",
        ],

        screenshots: [
            {
                src: "/images/projects/replate.webp",
                alt: "RePlate marketplace mockup showing surplus food listings",
                caption: "Surplus food marketplace mockup",
                available: true,
            },
            {
                src: "/images/projects/replate/listings.webp",
                alt: "RePlate food listings",
                caption: "Surplus food discovery",
                available: false,
            },
        ],
    },

    // FeelBack

    {
        projectId: "feelback",

        objective:
            "Explore natural language processing techniques to categorize student feedback into understandable sentiment groups.",

        architecture: [
            {
                title: "User Interface",
                description:
                    "Interactive interface for entering feedback and viewing analysis.",
                technologies: ["Streamlit"],
                color: "#60A5FA",
            },
            {
                title: "Processing Layer",
                description:
                    "Text processing and application logic.",
                technologies: ["Python"],
                color: "#A78BFA",
            },
            {
                title: "Sentiment Analysis",
                description:
                    "Text polarity analysis and sentiment categorization.",
                technologies: ["TextBlob"],
                color: "#34D399",
            },
        ],

        workflow: [
            "Accept textual feedback",
            "Process the input text",
            "Analyze sentiment polarity",
            "Display sentiment classification",
        ],

        challenges: [
            {
                title: "Language Ambiguity",
                description:
                    "Sarcasm and contextual expressions can be difficult for basic sentiment analysis methods.",
            },
            {
                title: "Classification Quality",
                description:
                    "Sentiment results require careful interpretation and evaluation.",
            },
            {
                title: "Result Presentation",
                description:
                    "Analysis should be presented in a clear and understandable format.",
            },
        ],

        learningOutcomes: [
            "Natural language processing fundamentals",
            "Python-based text analysis",
            "Streamlit application development",
            "Sentiment classification concepts",
        ],

        futureImprovements: [
            "Multilingual feedback support",
            "Advanced sentiment models",
            "Batch feedback analysis",
            "Improved evaluation and reporting",
        ],

        screenshots: [
            {
                src: "/images/projects/feelback.webp",
                alt: "FeelBack dashboard mockup showing positive, neutral and negative feedback",
                caption: "Sentiment analysis dashboard mockup",
                available: true,
            },
            {
                src: "/images/projects/feelback/results.webp",
                alt: "FeelBack sentiment results",
                caption: "Sentiment classification results",
                available: false,
            },
        ],
    },
];

export function getCaseStudyByProjectId(
    projectId: string
) {
    return caseStudies.find(
        (study) => study.projectId === projectId
    );
}
