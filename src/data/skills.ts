
import type {
    Skill,
    SkillCategoryItem,
    SkillLevel,
} from "@/types/skills";

export const skillCategories: SkillCategoryItem[] = [
    { id: "all", label: "All Technologies" },
    { id: "languages", label: "Languages" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "database", label: "Databases" },
    { id: "ai", label: "AI & ML" },
    { id: "tools", label: "Tools & Platforms" },
];

export const skillLevels: Record<
    SkillLevel,
    { label: string; className: string }
> = {
    project: {
        label: "Project experience",
        className: "text-emerald-400",
    },
    familiar: {
        label: "Familiar",
        className: "text-blue-400",
    },
    learning: {
        label: "Currently learning",
        className: "text-amber-400",
    },
};

export const skills: Skill[] = [
    // Programming languages

    {
        id: "python",
        name: "Python",
        category: "languages",
        description: "Programming, backend development and AI applications.",
        color: "#3776AB",
        level: "project",
    },
    {
        id: "javascript",
        name: "JavaScript",
        category: "languages",
        description: "Interactive websites and application development.",
        color: "#F7DF1E",
        level: "project",
    },
    {
        id: "typescript",
        name: "TypeScript",
        category: "languages",
        description: "Type-safe modern web applications.",
        color: "#3178C6",
        level: "project",
    },
    {
        id: "java",
        name: "Java",
        category: "languages",
        description: "Object-oriented programming fundamentals.",
        color: "#F89820",
        level: "familiar",
    },
    {
        id: "cpp",
        name: "C++",
        category: "languages",
        description: "Programming fundamentals and problem solving.",
        color: "#00599C",
        level: "familiar",
    },

    // Frontend development

    {
        id: "html",
        name: "HTML5",
        category: "frontend",
        description: "Semantic and accessible web page structure.",
        color: "#E34F26",
        level: "project",
    },
    {
        id: "css",
        name: "CSS3",
        category: "frontend",
        description: "Responsive layouts and modern visual styling.",
        color: "#663399",
        level: "project",
    },
    {
        id: "tailwind",
        name: "Tailwind CSS",
        category: "frontend",
        description: "Utility-first responsive interface development.",
        color: "#06B6D4",
        level: "project",
    },
    {
        id: "react",
        name: "React",
        category: "frontend",
        description: "Component-based interactive user interfaces.",
        color: "#61DAFB",
        level: "project",
    },
    {
        id: "nextjs",
        name: "Next.js",
        category: "frontend",
        description: "Modern full stack React applications.",
        color: "#FFFFFF",
        level: "project",
    },
    {
        id: "bootstrap",
        name: "Bootstrap",
        category: "frontend",
        description: "Responsive web layouts and UI components.",
        color: "#7952B3",
        level: "project",
    },

    // Backend development

    {
        id: "django",
        name: "Django",
        category: "backend",
        description: "Python-based backend and full stack applications.",
        color: "#44B78B",
        level: "project",
    },
    {
        id: "nodejs",
        name: "Node.js",
        category: "backend",
        description: "Server-side JavaScript development.",
        color: "#339933",
        level: "project",
    },
    {
        id: "express",
        name: "Express.js",
        category: "backend",
        description: "Backend services and REST API development.",
        color: "#E2E8F0",
        level: "project",
    },

    // Database technologies

    {
        id: "mongodb",
        name: "MongoDB",
        category: "database",
        description: "Document-oriented application data storage.",
        color: "#47A248",
        level: "project",
    },
    {
        id: "postgresql",
        name: "PostgreSQL",
        category: "database",
        description: "Relational database management.",
        color: "#60A5FA",
        level: "familiar",
    },
    {
        id: "sql",
        name: "SQL",
        category: "database",
        description: "Database queries and relational data operations.",
        color: "#38BDF8",
        level: "familiar",
    },

    // Artificial intelligence

    {
        id: "scikitlearn",
        name: "Scikit-learn",
        category: "ai",
        description: "Machine learning and predictive modeling.",
        color: "#F7931E",
        level: "project",
    },
    {
        id: "langchain",
        name: "LangChain",
        category: "ai",
        description: "LLM-powered applications and AI workflows.",
        color: "#5EEAD4",
        level: "learning",
    },
    {
        id: "chromadb",
        name: "ChromaDB",
        category: "ai",
        description: "Vector storage and semantic retrieval.",
        color: "#A78BFA",
        level: "project",
    },
    {
        id: "sentence-transformers",
        name: "Sentence Transformers",
        category: "ai",
        description: "Text embeddings and semantic similarity.",
        color: "#FFD21E",
        level: "project",
    },

    // Development tools

    {
        id: "git",
        name: "Git",
        category: "tools",
        description: "Source code version control.",
        color: "#F05032",
        level: "project",
    },
    {
        id: "github",
        name: "GitHub",
        category: "tools",
        description: "Repository management and collaboration.",
        color: "#FFFFFF",
        level: "project",
    },
    {
        id: "vscode",
        name: "VS Code",
        category: "tools",
        description: "Code editing and development workflows.",
        color: "#007ACC",
        level: "project",
    },
    {
        id: "vercel",
        name: "Vercel",
        category: "tools",
        description: "Web application deployment and hosting.",
        color: "#FFFFFF",
        level: "project",
    },
    {
        id: "render",
        name: "Render",
        category: "tools",
        description: "Cloud deployment and application hosting.",
        color: "#A78BFA",
        level: "project",
    },
];

export const learningTopics = [
    {
        title: "Artificial Intelligence",
        description: "Machine learning, generative AI and intelligent applications.",
        color: "#A78BFA",
    },
    {
        title: "Data Structures & Algorithms",
        description: "Problem solving and efficient programming techniques.",
        color: "#60A5FA",
    },
    {
        title: "Advanced Full Stack Development",
        description: "Scalable architecture, APIs and modern web technologies.",
        color: "#22D3EE",
    },
    {
        title: "JavaScript & TypeScript",
        description: "Modern JavaScript, asynchronous programming and type-safe application development.",
        color: "#F7DF1E",
    },
    {
        title: "React & Next.js",
        description: "Reusable UI components, routing and server rendering.",
        color: "#61DAFB",
    },
    {
        title: "Node.js & Express.js",
        description: "Server-side JavaScript, middleware and REST API development.",
        color: "#339933",
    },
];
