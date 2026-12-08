import { siteConfig } from "@/config/site";

export const seoConfig = {
    defaultTitle: siteConfig.title,
    titleTemplate: `%s | ${siteConfig.name}`,
    googleVerification: undefined,

    title: {
        default: siteConfig.title,
        template: `%s | ${siteConfig.name}`,
    },

    description: siteConfig.description,
    keywords: [...siteConfig.keywords],

    authors: [
        {
            name: siteConfig.name,
            url: siteConfig.github,
        },
    ],

    creator: siteConfig.name,

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },

    openGraph: {
        title: siteConfig.title,
        description: siteConfig.description,
        type: "website",
        locale: siteConfig.locale,
        siteName: siteConfig.name,
    },

    twitter: {
        card: "summary_large_image",
        title: siteConfig.title,
        description: siteConfig.description,
    },
} as const;
