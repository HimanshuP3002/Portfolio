import type { Metadata } from "next";

import { seoConfig } from "@/config/seo";

interface CreateMetadataOptions {
    title?: string;
    description?: string;
    keywords?: readonly string[];
    canonical?: string;
    image?: string;
    imageAlt?: string;
    noIndex?: boolean;
    twitterCard?: "summary" | "summary_large_image";
}

export function createMetadata({
    title,
    description = seoConfig.description,
    keywords = [],
    canonical,
    image,
    imageAlt,
    noIndex = false,
    twitterCard,
}: CreateMetadataOptions = {}): Metadata {
    const resolvedTitle = title ?? seoConfig.title.default;
    const resolvedKeywords = Array.from(
        new Set([
            ...seoConfig.keywords,
            ...keywords,
        ])
    );

    return {
        title: resolvedTitle,
        description,
        keywords: resolvedKeywords,

        alternates: canonical
            ? { canonical }
            : undefined,

        robots: noIndex
            ? {
                index: false,
                follow: false,
            }
            : seoConfig.robots,

        openGraph: {
            ...seoConfig.openGraph,
            title: resolvedTitle,
            description,
            images: image
                ? [
                    {
                        url: image,
                        alt: imageAlt ?? resolvedTitle,
                    },
                ]
                : undefined,
        },

        twitter: {
            ...seoConfig.twitter,
            card: twitterCard ?? (
                image
                    ? "summary_large_image"
                    : seoConfig.twitter.card
            ),
            title: resolvedTitle,
            description,
            images: image ? [image] : undefined,
        },
    };
}
