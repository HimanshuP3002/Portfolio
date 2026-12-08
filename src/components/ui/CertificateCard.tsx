
"use client";

import { useState } from "react";
import Image from "next/image";
import VisuallyHidden from "@/components/ui/VisuallyHidden";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    Monitor,
    Code2,
    Coffee,
    Database,
    Trophy,
    Terminal,
    ArrowUpRight,
    CalendarDays,
    Building2,
    Maximize2,
} from "lucide-react";

import type { Certificate } from "@/types/certificates";

import {
    certificateCategoryLabels,
} from "@/data/certificates";

const certificateIcons = {
    computer: Monitor,
    python: Terminal,
    java: Coffee,
    database: Database,
    code: Code2,
    trophy: Trophy,
};

interface CertificateCardProps {
    certificate: Certificate;
    index: number;
    onView: (certificate: Certificate) => void;
}

export default function CertificateCard({
    certificate,
    index,
    onView,
}: CertificateCardProps) {
    const [imageFailed, setImageFailed] =
        useState(false);

    const reducedMotion = usePrefersReducedMotion();

    const Icon = certificateIcons[certificate.icon];

    const hasImage =
        certificate.image.available && !imageFailed;

    return (
        <motion.article
            layout={!reducedMotion}
            initial={
                reducedMotion
                    ? false
                    : { opacity: 0, y: 20 }
            }
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.1,
            }}
            exit={{ opacity: 0 }}
            transition={{
                duration: reducedMotion ? 0 : 0.4,
                delay: reducedMotion
                    ? 0
                    : Math.min(index * 0.05, 0.2),
            }}
            className="certificate-card group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-surface/70"
        >

            {/* Certificate preview */}

            <button
                type="button"
                onClick={() => onView(certificate)}
                className="relative m-4 aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.08]"
                style={{
                    backgroundColor: `${certificate.color}08`,
                }}
            >

                {hasImage ? (
                    <Image
                        src={certificate.image.src}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 400px"
                        onError={() => setImageFailed(true)}
                        className="object-contain p-2 transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">

                        <div
                            aria-hidden="true"
                            className="grid-background absolute inset-0 opacity-30"
                        />

                        <div
                            className="relative flex h-20 w-20 items-center justify-center rounded-[24px] border"
                            style={{
                                color: certificate.color,
                                borderColor: `${certificate.color}40`,
                                backgroundColor: `${certificate.color}15`,
                                boxShadow: `0 0 45px ${certificate.color}15`,
                            }}
                        >

                            <Icon
                                size={38}
                                strokeWidth={1.5}
                            />

                        </div>

                        <span
                            className="relative font-display text-xl font-semibold"
                            style={{ color: certificate.color }}
                        >
                            {certificate.shortName}
                        </span>

                        <span className="relative font-mono text-[9px] uppercase tracking-widest text-muted">
                            Credential Overview
                        </span>

                    </div>
                )}

                <VisuallyHidden>
                    View {certificate.title}
                </VisuallyHidden>

                <span className="absolute right-3 top-3 rounded-xl border border-white/10 bg-background/80 p-2.5 backdrop-blur">

                    <Maximize2 size={15} />

                </span>

            </button>

            {/* Certificate information */}

            <div className="flex flex-1 flex-col px-6 pb-6">

                <div className="mb-4 flex flex-wrap items-center gap-2">

                    <span
                        className="rounded-lg border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wide"
                        style={{
                            color: certificate.color,
                            borderColor: `${certificate.color}30`,
                            backgroundColor: `${certificate.color}10`,
                        }}
                    >
                        {
                            certificateCategoryLabels[
                            certificate.category
                            ]
                        }
                    </span>

                </div>

                <h3 className="font-display text-xl font-semibold leading-snug">

                    {certificate.title}

                </h3>

                <div className="mt-3 space-y-2">

                    {certificate.issuer && (
                        <p className="flex items-center gap-2 text-xs text-muted">

                            <Building2 size={15} />

                            {certificate.issuer}

                        </p>
                    )}

                    {certificate.issuedDate && (
                        <p className="flex items-center gap-2 text-xs text-muted">

                            <CalendarDays size={15} />

                            {certificate.issuedDate}

                        </p>
                    )}

                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">

                    {certificate.description}

                </p>

                {/* Related skills */}

                <div className="mb-6 mt-5 flex flex-wrap gap-2">

                    {certificate.skills
                        .slice(0, 3)
                        .map((skill) => (
                            <span
                                key={skill}
                                className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11px] text-muted"
                            >

                                {skill}

                            </span>
                        ))}

                </div>

                {/* View credential button */}

                <button
                    type="button"
                    onClick={() => onView(certificate)}
                    className="mt-auto flex w-full items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm font-medium transition-colors hover:text-primary"
                >

                    View Details

                    <ArrowUpRight
                        size={17}
                        style={{ color: certificate.color }}
                    />

                </button>

            </div>

        </motion.article>
    );
}
