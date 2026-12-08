
"use client";

import { useState } from "react";

import {
    motion,
    AnimatePresence,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

import {
    Award,
    Layers,
    TrendingUp,
    GraduationCap,
    Sparkles,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import CertificateCard from "@/components/ui/CertificateCard";
import CertificateViewer from "@/components/ui/CertificateViewer";

import {
    certificates,
    certificateCategories,
} from "@/data/certificates";

import type {
    Certificate,
    CertificateCategory,
} from "@/types/certificates";

import { cn } from "@/lib/utils";

const statistics = [
    {
        label: "Credentials",
        value: String(certificates.length).padStart(2, "0"),
        icon: Award,
        color: "#60A5FA",
    },
    {
        label: "Learning Categories",
        value: String(
            new Set(
                certificates.map((item) => item.category)
            ).size
        ).padStart(2, "0"),
        icon: Layers,
        color: "#A78BFA",
    },
    {
        label: "Learning Journey",
        value: "Active",
        icon: TrendingUp,
        color: "#34D399",
    },
];

export default function Certifications() {
    const reducedMotion = usePrefersReducedMotion();

    const [category, setCategory] =
        useState<CertificateCategory | "all">("all");

    const [selectedCertificate, setSelectedCertificate] =
        useState<Certificate | null>(null);

    const filteredCertificates = certificates.filter(
        (certificate) =>
            category === "all" ||
            certificate.category === category
    );

    return (
        <section
            id="certifications"
            aria-labelledby="certifications-heading"
            className="section-padding relative isolate overflow-hidden border-t border-white/5"
        >

            {/* Ambient background */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[150px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-secondary/5 blur-[150px]"
            />

            <div className="container-custom">

                <SectionHeading
                    headingId="certifications-heading"
                    label="06 / CREDENTIALS"
                    title="Learning Beyond"
                    highlight="Limits."
                    description="A collection of technical learning, certifications, workshops and academic achievements."
                />

                {/* Credential statistics */}

                <div className="mb-10 grid gap-4 sm:grid-cols-3">

                    {statistics.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <BentoCard
                                key={stat.label}
                                delay={index * 0.05}
                                glow="none"
                                className="p-5 sm:p-6"
                            >

                                <div className="flex items-center gap-4">

                                    <div
                                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border"
                                        style={{
                                            color: stat.color,
                                            borderColor: `${stat.color}30`,
                                            backgroundColor: `${stat.color}10`,
                                        }}
                                    >

                                        <Icon
                                            size={27}
                                            strokeWidth={1.7}
                                        />

                                    </div>

                                    <div className="min-w-0">

                                        <p
                                            className="font-display text-3xl font-bold"
                                            style={{ color: stat.color }}
                                        >

                                            {stat.value}

                                        </p>

                                        <p className="mt-2 text-xs text-muted">

                                            {stat.label}

                                        </p>

                                    </div>

                                </div>

                            </BentoCard>
                        );
                    })}

                </div>

                {/* Category filters */}

                <div className="mb-10 rounded-2xl border border-white/[0.08] bg-surface/50 p-4 sm:p-5">

                    <div
                        role="group"
                        aria-label="Filter credentials"
                        className="flex flex-wrap gap-2"
                    >

                        {certificateCategories.map((item) => {
                            const active = category === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setCategory(item.id)}
                                    className={cn(
                                        "relative isolate rounded-xl px-4 py-3 text-xs font-medium transition-colors sm:text-sm",
                                        active
                                            ? "text-white"
                                            : "text-muted hover:bg-white/5 hover:text-foreground"
                                    )}
                                >

                                    {active && (
                                        <motion.span
                                            layoutId={
                                                reducedMotion
                                                    ? undefined
                                                    : "active-certificate-category"
                                            }
                                            className="absolute inset-0 -z-10 rounded-xl border border-primary/40 bg-primary/20"
                                            transition={{
                                                duration: reducedMotion ? 0 : 0.25,
                                            }}
                                        />
                                    )}

                                    {item.label}

                                </button>
                            );
                        })}

                    </div>

                    <p
                        aria-live="polite"
                        className="mt-5 font-mono text-xs text-muted"
                    >

                        SHOWING {filteredCertificates.length} /{" "}
                        {certificates.length} CREDENTIALS

                    </p>

                </div>

                {/* Certificate grid */}

                <motion.div
                    layout={!reducedMotion}
                    className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3"
                >

                    <AnimatePresence initial={false}>

                        {filteredCertificates.map(
                            (certificate, index) => (
                                <CertificateCard
                                    key={certificate.id}
                                    certificate={certificate}
                                    index={index}
                                    onView={setSelectedCertificate}
                                />
                            )
                        )}

                    </AnimatePresence>

                </motion.div>

                {/* Empty state */}

                {filteredCertificates.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center">

                        <Award
                            size={40}
                            className="mx-auto mb-5 text-muted"
                        />

                        <h3 className="font-display text-xl">
                            No credentials in this category
                        </h3>

                        <button
                            type="button"
                            onClick={() => setCategory("all")}
                            className="mt-5 text-sm text-primary"
                        >

                            View All Credentials

                        </button>

                    </div>
                )}

                {/* Continuous learning banner */}

                <div className="relative isolate mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-surface/60 p-8 text-center sm:p-12">

                    <div
                        aria-hidden="true"
                        className="grid-background absolute inset-0 -z-10 opacity-30"
                    />

                    <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-secondary/25 bg-secondary/10 text-violet-400">

                        <GraduationCap size={32} />

                        <Sparkles
                            size={18}
                            className="absolute -right-2 -top-2 text-accent"
                        />

                    </div>

                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        Continuous Development
                    </p>

                    <h3 className="font-display text-3xl font-bold sm:text-4xl">

                        Never Stop

                        <span className="gradient-text">
                            {" "}Learning.
                        </span>

                    </h3>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted">

                        Every new skill, certification and learning
                        experience contributes to my growth as a
                        software engineer.

                    </p>

                </div>

            </div>

            {/* Interactive credential viewer */}

            <CertificateViewer
                certificate={selectedCertificate}
                onClose={() => setSelectedCertificate(null)}
            />

        </section>
    );
}
