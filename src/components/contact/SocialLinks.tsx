import { ArrowUpRight } from "lucide-react";

import { socialLinks } from "@/config/contact";

export default function SocialLinks() {
    const availableLinks = socialLinks.filter(({ url }) => url.trim());

    if (availableLinks.length === 0) {
        return null;
    }

    return (
        <ul aria-label="Find me online" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {availableLinks.map(({ id, name, description, url, color }) => (
                <li key={id}>
                    <a
                        href={url}
                        className="flex h-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-surface/60 p-4 transition-colors hover:border-primary/40"
                    >
                        <span>
                            <span className="block font-medium" style={{ color }}>
                                {name}
                            </span>
                            <span className="mt-1 block text-sm text-muted">
                                {description}
                            </span>
                        </span>
                        <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-muted" />
                    </a>
                </li>
            ))}
        </ul>
    );
}
