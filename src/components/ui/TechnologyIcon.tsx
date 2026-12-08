
import {
    siPython,
    siJavascript,
    siTypescript,
    siOpenjdk,
    siCplusplus,
    siHtml5,
    siCss,
    siTailwindcss,
    siReact,
    siNextdotjs,
    siBootstrap,
    siDjango,
    siNodedotjs,
    siExpress,
    siMongodb,
    siPostgresql,
    siScikitlearn,
    siLangchain,
    siHuggingface,
    siGit,
    siGithub,
    siVercel,
    siRender,
} from "simple-icons";

import {
    Code2,
    Database,
    Terminal,
    Braces,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
    // Existing imports
    siStreamlit,
} from "simple-icons";

const iconMap = {
    python: siPython,
    javascript: siJavascript,
    typescript: siTypescript,
    java: siOpenjdk,
    cpp: siCplusplus,
    html: siHtml5,
    css: siCss,
    tailwind: siTailwindcss,
    react: siReact,
    nextjs: siNextdotjs,
    bootstrap: siBootstrap,
    django: siDjango,
    nodejs: siNodedotjs,
    express: siExpress,
    mongodb: siMongodb,
    postgresql: siPostgresql,
    scikitlearn: siScikitlearn,
    langchain: siLangchain,
    "sentence-transformers": siHuggingface,
    git: siGit,
    github: siGithub,
    vercel: siVercel,
    render: siRender,
    streamlit: siStreamlit,
};

interface TechnologyIconProps {
    id: string;
    color: string;
    className?: string;
}

export default function TechnologyIcon({
    id,
    color,
    className,
}: TechnologyIconProps) {
    const icon =
        iconMap[id as keyof typeof iconMap];

    if (icon) {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill={color}
                className={cn("h-8 w-8", className)}
            >
                <path d={icon.path} />
            </svg>
        );
    }

    const FallbackIcon =
        id === "sql" || id === "chromadb"
            ? Database
            : id === "vscode"
                ? Terminal
                : id === "code"
                    ? Braces
                    : Code2;

    return (
        <FallbackIcon
            aria-hidden="true"
            style={{ color }}
            className={cn("h-8 w-8", className)}
        />
    );
}
