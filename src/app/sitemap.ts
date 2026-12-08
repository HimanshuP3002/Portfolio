import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
    const projectPages: MetadataRoute.Sitemap = projects
        .filter(
            (project) => project.caseStudy.available
        )
        .map((project) => ({
            url: `${siteConfig.url}/projects/${project.slug}`,
            changeFrequency: "monthly",
            priority: 0.8,
        }));

    return [
        {
            url: siteConfig.url,
            changeFrequency: "weekly",
            priority: 1,
        },
        ...projectPages,
    ];
}
