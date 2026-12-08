import { existsSync } from "node:fs";
import { join } from "node:path";

import {
    Heart,
    MapPin,
    Code2,
} from "lucide-react";

import BrandLogo from "@/components/ui/BrandLogo";

import FooterCTA from "@/components/footer/FooterCTA";
import FooterSocials from "@/components/footer/FooterSocials";
import FooterNavigation from "@/components/footer/FooterNavigation";
import FooterTechStack from "@/components/footer/FooterTechStack";

import { personalData } from "@/data/personal";
import { footerConfig } from "@/config/footer";
import { contactConfig } from "@/config/contact";

export default function Footer() {
    const currentYear =
        new Date().getUTCFullYear();
    const showResume = footerConfig.resume.available &&
        existsSync(join(process.cwd(), "public", footerConfig.resume.url.slice(1)));

    return (
        <footer
            id="site-footer"
            className="relative isolate overflow-hidden border-t border-white/10"
        >

            {/* Ambient background */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/4 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[150px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 -z-10 h-80 w-80 rounded-full bg-secondary/5 blur-[130px]"
            />

            <div className="container-custom pb-8 pt-12 sm:pt-16">

                {/* Collaboration CTA */}

                <FooterCTA showResume={showResume} />

                {/* Main footer content */}

                <div className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16 lg:py-20">

                    {/* Brand identity */}

                    <div className="max-w-sm">

                        <BrandLogo
                            variant="flat"
                            showText
                        />

                        <p className="mt-6 font-display text-lg font-semibold leading-relaxed">
                            {footerConfig.tagline}
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-muted">
                            {footerConfig.description}
                        </p>

                        <div className="mt-7">
                            <FooterSocials />
                        </div>

                        <div className="mt-7 flex items-center gap-2 text-xs text-muted">

                            <MapPin
                                size={16}
                                className="shrink-0 text-accent"
                                aria-hidden="true"
                            />

                            {contactConfig.location}

                        </div>

                    </div>

                    {/* Navigation columns */}

                    <FooterNavigation showResume={showResume} />

                </div>

                {/* Technology and availability */}

                <div className="flex flex-col gap-6 border-y border-white/10 py-6 xl:flex-row xl:items-center xl:justify-between">

                    <FooterTechStack />

                    <div
                        className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs ${contactConfig.availability
                                ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
                                : "border-white/10 bg-white/5 text-muted"
                            }`}
                    >

                        <span className="relative flex h-2 w-2">

                            {contactConfig.availability && (
                                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                            )}

                            <span
                                className={`relative h-2 w-2 rounded-full ${contactConfig.availability
                                        ? "bg-emerald-400"
                                        : "bg-slate-500"
                                    }`}
                            />

                        </span>

                        {contactConfig.availability
                            ? "Open to Opportunities"
                            : "Currently Unavailable"}

                    </div>

                </div>

                {/* Bottom copyright bar */}

                <div className="flex flex-col items-start gap-5 pb-10 pt-8 sm:pb-4 lg:flex-row lg:items-center lg:justify-between">

                    <div className="space-y-2">

                        <p className="text-xs leading-relaxed text-muted">
                            © {currentYear} {personalData.fullName}.
                            {" "}All rights reserved.
                        </p>

                        <p className="flex flex-wrap items-center gap-1.5 text-xs text-muted">

                            Designed &amp; developed with

                            <Heart
                                size={13}
                                className="fill-red-400 text-red-400"
                                aria-label="love"
                            />

                            in {footerConfig.country}.

                        </p>

                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                        <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-[10px] text-muted">

                            <Code2
                                size={14}
                                className="text-primary"
                                aria-hidden="true"
                            />

                            Portfolio v{footerConfig.version}

                        </span>

                        <a
                            href={personalData.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link text-xs text-muted"
                        >
                            Explore my GitHub
                        </a>

                    </div>

                </div>

            </div>

        </footer>
    );
}
