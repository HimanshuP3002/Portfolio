
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";

import {
    projects,
    getProjectBySlug,
} from "@/data/projects";

import {
    getCaseStudyByProjectId,
} from "@/data/case-studies";

interface ProjectPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export function generateStaticParams() {
    return projects
        .filter(
            (project) =>
                project.caseStudy.available &&
                getCaseStudyByProjectId(project.id)
        )
        .map((project) => ({
            slug: project.slug,
        }));
}

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;

    const project = getProjectBySlug(slug);

    if (!project || !project.caseStudy.available) {
        return {
            title: "Project Not Found",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    return {
        title: project.name,

        description: project.description,

        keywords: [
            project.name,
            ...project.technologies.map(
                (technology) => technology.name
            ),
            "Himanshu Pandey",
            "Developer Portfolio",
            "Project Case Study",
        ],

        openGraph: {
            title: project.name,
            description: project.description,
            type: "website",
        },

        twitter: {
            card: "summary",
            title: project.name,
            description: project.description,
        },
    };
}

export default async function ProjectPage({
    params,
}: ProjectPageProps) {
    const { slug } = await params;

    const project = getProjectBySlug(slug);

    if (!project || !project.caseStudy.available) {
        notFound();
    }

    const study = getCaseStudyByProjectId(
        project.id
    );

    if (!study) {
        notFound();
    }

    return (
        <ProjectCaseStudy
            project={project}
            study={study}
        />
    );
}
