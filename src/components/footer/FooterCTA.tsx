
import Link from "next/link";

import {
    ArrowUpRight,
    FileText,
    Download,
    Sparkles,
} from "lucide-react";

import { footerConfig } from "@/config/footer";
import { contactConfig } from "@/config/contact";

export default function FooterCTA({ showResume }: { showResume: boolean }) {
    return (
        <div className="footer-cta relative isolate overflow-hidden rounded-[28px] border border-primary/20 bg-surface/70 p-7 sm:p-10 lg:p-14">

            <div
                aria-hidden="true"
                className="grid-background absolute inset-0 -z-10 opacity-30"
            />

            <div
                aria-hidden="true"
                className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-primary/15 blur-[110px]"
            />

            <div
                aria-hidden="true"
                className="absolute -bottom-40 left-1/4 -z-10 h-80 w-80 rounded-full bg-secondary/10 blur-[100px]"
            />

            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                <div className="max-w-2xl">

                    <div className="flex items-center gap-2">

                        <Sparkles
                            size={16}
                            className="text-accent"
                        />

                        <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                            {contactConfig.availability
                                ? "Available for Collaboration"
                                : "Let's Stay Connected"}
                        </p>

                    </div>

                    <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">

                        Let&apos;s create

                        <span className="gradient-text">
                            {" "}what comes next.
                        </span>

                    </h2>

                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                        Building intelligent solutions,
                        exploring new possibilities and
                        connecting through technology.
                    </p>

                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">

                    <Link
                        href="/#contact"
                        className="inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                    >
                        Let&apos;s Talk

                        <ArrowUpRight size={19} />
                    </Link>

                    {showResume && (
                        <>
                            <a
                                href={footerConfig.resume.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium transition-colors hover:border-primary/30"
                            >
                                <FileText size={18} />

                                View Resume
                            </a>

                            <a
                                href={footerConfig.resume.url}
                                download={footerConfig.resume.fileName}
                                aria-label="Download resume PDF"
                                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-primary/30 hover:text-primary"
                            >
                                <Download size={19} />
                            </a>
                        </>
                    )}

                </div>

            </div>

        </div>
    );
}
