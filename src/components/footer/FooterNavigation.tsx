
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import {
    footerNavigation,
    footerConfig,
} from "@/config/footer";

export default function FooterNavigation({ showResume }: { showResume: boolean }) {
    return (
        <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3"
        >

            {footerNavigation.map((group) => (
                <div key={group.title}>

                    <h3 className="mb-5 font-display text-sm font-semibold text-foreground">
                        {group.title}
                    </h3>

                    <ul className="space-y-3">

                        {group.links.map((link) => (
                            <li key={`${group.title}-${link.label}`}>

                                {link.external ? (
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-link inline-flex items-center gap-1.5 text-sm text-muted"
                                    >
                                        {link.label}

                                        <ArrowUpRight
                                            size={12}
                                            aria-hidden="true"
                                        />
                                    </a>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="footer-link inline-flex text-sm text-muted"
                                    >
                                        {link.label}
                                    </Link>
                                )}

                            </li>
                        ))}

                        {group.title === "Connect" &&
                            showResume && (
                                <li>
                                    <a
                                        href={footerConfig.resume.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="footer-link inline-flex items-center gap-1.5 text-sm text-muted"
                                    >
                                        Resume

                                        <ArrowUpRight
                                            size={12}
                                            aria-hidden="true"
                                        />
                                    </a>
                                </li>
                            )}

                    </ul>

                </div>
            ))}

        </nav>
    );
}
