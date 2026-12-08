
import {
    Mail,
    Users,
    BriefcaseBusiness,
    Globe,
} from "lucide-react";

import {
    siGithub,
    siUpwork,
    siFiverr,
} from "simple-icons";

import { socialLinks } from "@/config/contact";

const brandIcons = {
    github: siGithub,
    upwork: siUpwork,
    fiverr: siFiverr,
};

export default function FooterSocials() {
    const configuredLinks = socialLinks.filter(
        (social) =>
            social.url.startsWith("https://") ||
            social.url.startsWith("mailto:")
    );

    if (!configuredLinks.length) {
        return null;
    }

    return (
        <div
            role="group"
            aria-label="Professional social profiles"
            className="flex flex-wrap items-center gap-3"
        >

            {configuredLinks.map((social) => {
                const brand =
                    brandIcons[
                    social.id as keyof typeof brandIcons
                    ];

                const FallbackIcon =
                    social.id === "email"
                        ? Mail
                        : social.id === "linkedin"
                            ? Users
                            : social.id === "contra"
                                ? BriefcaseBusiness
                                : Globe;

                return (
                    <a
                        key={social.id}
                        href={social.url}
                        target={
                            social.id === "email"
                                ? undefined
                                : "_blank"
                        }
                        rel={
                            social.id === "email"
                                ? undefined
                                : "noopener noreferrer"
                        }
                        aria-label={`Connect through ${social.name}`}
                        title={social.name}
                        className="footer-social flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface/70 text-muted"
                        style={{
                            "--social-color": social.color,
                        } as React.CSSProperties}
                    >

                        {brand ? (
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="h-5 w-5"
                            >
                                <path d={brand.path} />
                            </svg>
                        ) : (
                            <FallbackIcon
                                size={20}
                                aria-hidden="true"
                            />
                        )}

                    </a>
                );
            })}

        </div>
    );
}
