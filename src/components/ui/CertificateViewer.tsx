
"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import Image from "next/image";

import {
    X,
    Award,
    Download,
    ExternalLink,
    CalendarDays,
    Building2,
    Fingerprint,
    CheckCircle2,
} from "lucide-react";

import type { Certificate } from "@/types/certificates";

import {
    certificateCategoryLabels,
} from "@/data/certificates";

interface CertificateViewerProps {
    certificate: Certificate | null;
    onClose: () => void;
}

export default function CertificateViewer({
    certificate,
    onClose,
}: CertificateViewerProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    const [failedImages, setFailedImages] =
        useState<string[]>([]);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (certificate && !dialog.open) {
            dialog.showModal();
        }

        if (!certificate && dialog.open) {
            dialog.close();
        }
    }, [certificate]);

    const hasImage =
        certificate?.image.available &&
        !failedImages.includes(certificate.image.src);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="certificate-viewer-title"
            onClose={onClose}
            className="certificate-viewer"
        >

            {certificate && (
                <div className="relative">

                    {/* Viewer header */}

                    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-surface/95 p-3 backdrop-blur-xl sm:gap-4 sm:p-5">

                        <div>

                            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                                Credential Details
                            </p>

                            <h2
                                id="certificate-viewer-title"
                                className="safe-wrap mt-2 font-display text-lg font-semibold"
                            >
                                {certificate.shortName}
                            </h2>

                        </div>

                        <button
                            type="button"
                            autoFocus
                            aria-label="Close certificate viewer"
                            onClick={() => dialogRef.current?.close()}
                            className="touch-target shrink-0 rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:bg-white/10"
                        >

                            <X size={21} />

                        </button>

                    </header>

                    <div className="space-y-7 p-5 sm:p-8">

                        {/* Certificate image */}

                        <div
                            className="relative overflow-hidden rounded-2xl border border-white/10"
                            style={{
                                backgroundColor: `${certificate.color}08`,
                            }}
                        >

                            {hasImage ? (
                                <div className="relative h-[clamp(10rem,45dvh,31.25rem)] w-full">

                                    <Image
                                        src={certificate.image.src}
                                        alt={certificate.image.alt}
                                        fill
                                        sizes="90vw"
                                        className="object-contain p-3"
                                        onError={() =>
                                            setFailedImages((previous) => [
                                                ...previous,
                                                certificate.image.src,
                                            ])
                                        }
                                    />

                                </div>
                            ) : (
                                <div className="flex min-h-56 flex-col items-center justify-center gap-4 p-8 text-center">

                                    <Award
                                        size={60}
                                        strokeWidth={1.2}
                                        style={{ color: certificate.color }}
                                    />

                                    <h3 className="font-display text-2xl font-semibold">

                                        {certificate.shortName}

                                    </h3>

                                    <p className="text-xs text-muted">
                                        Certificate image not currently available.
                                    </p>

                                </div>
                            )}

                        </div>

                        {/* Credential information */}

                        <div>

                            <span
                                className="font-mono text-xs uppercase tracking-widest"
                                style={{ color: certificate.color }}
                            >

                                {
                                    certificateCategoryLabels[
                                    certificate.category
                                    ]
                                }

                            </span>

                            <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">

                                {certificate.title}

                            </h3>

                            <p className="mt-4 text-sm leading-relaxed text-muted">

                                {certificate.description}

                            </p>

                        </div>

                        {/* Optional metadata */}

                        {(certificate.issuer ||
                            certificate.issuedDate ||
                            certificate.credentialId) && (

                                <div className="grid gap-3 sm:grid-cols-2">

                                    {certificate.issuer && (
                                        <div className="rounded-xl border border-white/10 bg-background/40 p-4">

                                            <Building2
                                                size={20}
                                                className="mb-3 text-primary"
                                            />

                                            <p className="text-xs text-muted">
                                                Issuing Organization
                                            </p>

                                            <p className="mt-2 text-sm font-medium">
                                                {certificate.issuer}
                                            </p>

                                        </div>
                                    )}

                                    {certificate.issuedDate && (
                                        <div className="rounded-xl border border-white/10 bg-background/40 p-4">

                                            <CalendarDays
                                                size={20}
                                                className="mb-3 text-primary"
                                            />

                                            <p className="text-xs text-muted">
                                                Issued Date
                                            </p>

                                            <p className="mt-2 text-sm font-medium">
                                                {certificate.issuedDate}
                                            </p>

                                        </div>
                                    )}

                                    {certificate.credentialId && (
                                        <div className="rounded-xl border border-white/10 bg-background/40 p-4 sm:col-span-2">

                                            <Fingerprint
                                                size={20}
                                                className="mb-3 text-primary"
                                            />

                                            <p className="text-xs text-muted">
                                                Credential ID
                                            </p>

                                            <p className="mt-2 break-all font-mono text-sm">
                                                {certificate.credentialId}
                                            </p>

                                        </div>
                                    )}

                                </div>

                            )}

                        {/* Skills */}

                        <div>

                            <h3 className="mb-5 font-display text-xl font-semibold">
                                Related Skills
                            </h3>

                            <div className="grid gap-3 sm:grid-cols-2">

                                {certificate.skills.map((skill) => (
                                    <div
                                        key={skill}
                                        className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3"
                                    >

                                        <CheckCircle2
                                            size={17}
                                            className="shrink-0"
                                            style={{ color: certificate.color }}
                                        />

                                        <span className="text-sm text-muted">
                                            {skill}
                                        </span>

                                    </div>
                                ))}

                            </div>

                        </div>

                        {/* Optional external actions */}

                        {(certificate.links?.verification ||
                            certificate.links?.download) && (

                                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">

                                    {certificate.links?.verification && (
                                        <a
                                            href={certificate.links.verification}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950"
                                        >

                                            <ExternalLink size={17} />

                                            Verify Credential

                                        </a>
                                    )}

                                    {certificate.links?.download && (
                                        <a
                                            href={certificate.links.download}
                                            download
                                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium"
                                        >

                                            <Download size={17} />

                                            Download Certificate

                                        </a>
                                    )}

                                </div>

                            )}

                    </div>

                </div>
            )}

        </dialog>
    );
}
