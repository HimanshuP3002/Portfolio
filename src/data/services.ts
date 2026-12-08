
import type {
    Service,
    DevelopmentStep,
} from "@/types/services";

export const services: Service[] = [
    {
        id: "ai-development",
        number: "01",
        title: "AI Application Development",
        category: "INTELLIGENT SYSTEMS",
        description:
            "Building intelligent applications that combine artificial intelligence, machine learning and modern software technologies to solve practical problems.",
        icon: "brain",
        color: "#A78BFA",
        features: [
            "AI-powered assistants",
            "Retrieval-augmented generation",
            "Semantic search applications",
            "Machine learning prototypes",
        ],
        technologies: [
            "Python",
            "Scikit-learn",
            "ChromaDB",
            "Sentence Transformers",
        ],
    },
    {
        id: "full-stack-development",
        number: "02",
        title: "Full Stack Development",
        category: "WEB APPLICATIONS",
        description:
            "Developing modern, responsive and database-driven web applications with thoughtful interfaces and structured backend architecture.",
        icon: "layers",
        color: "#60A5FA",
        features: [
            "Responsive web applications",
            "Interactive user dashboards",
            "Frontend and backend integration",
            "Database-driven platforms",
        ],
        technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
        ],
    },
    {
        id: "django-development",
        number: "03",
        title: "Django Development",
        category: "BACKEND ENGINEERING",
        description:
            "Creating structured Python web applications using Django, with a focus on maintainable architecture and practical functionality.",
        icon: "server",
        color: "#34D399",
        features: [
            "Custom Django applications",
            "Authentication systems",
            "Admin dashboards",
            "Backend business logic",
        ],
        technologies: [
            "Python",
            "Django",
            "HTML",
            "Tailwind CSS",
        ],
    },
    {
        id: "database-solutions",
        number: "04",
        title: "Database Solutions",
        category: "DATA MANAGEMENT",
        description:
            "Designing organized application data structures and integrating databases to support reliable data storage and retrieval.",
        icon: "database",
        color: "#22D3EE",
        features: [
            "Database schema design",
            "CRUD operations",
            "Database integration",
            "Document-oriented data storage",
        ],
        technologies: [
            "MongoDB",
            "PyMongo",
            "PostgreSQL",
            "SQL",
        ],
    },
    {
        id: "api-integration",
        number: "05",
        title: "API & System Integration",
        category: "CONNECTED APPLICATIONS",
        description:
            "Connecting application components and external services through structured APIs and practical integration workflows.",
        icon: "workflow",
        color: "#FBBF24",
        features: [
            "REST API development",
            "Third-party API integration",
            "Frontend-backend communication",
            "Data exchange workflows",
        ],
        technologies: [
            "Python",
            "JavaScript",
            "Node.js",
            "JSON",
        ],
    },
    {
        id: "application-deployment",
        number: "06",
        title: "Application Deployment",
        category: "CLOUD & HOSTING",
        description:
            "Preparing and publishing web applications using modern hosting platforms, version control and environment configuration.",
        icon: "cloud",
        color: "#F472B6",
        features: [
            "Web application hosting",
            "GitHub repository integration",
            "Environment configuration",
            "Deployment troubleshooting",
        ],
        technologies: [
            "Git",
            "GitHub",
            "Vercel",
            "Render",
        ],
    },
];

export const developmentProcess: DevelopmentStep[] = [
    {
        number: "01",
        title: "Discover",
        description:
            "Understand the problem, requirements and project objectives.",
    },
    {
        number: "02",
        title: "Design",
        description:
            "Plan the interface, architecture and technical approach.",
    },
    {
        number: "03",
        title: "Develop",
        description:
            "Implement features using appropriate technologies and structured code.",
    },
    {
        number: "04",
        title: "Deliver",
        description:
            "Test functionality, refine the experience and prepare for deployment.",
    },
];
