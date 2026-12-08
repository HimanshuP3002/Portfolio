
"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import {
    Images,
    Maximize2,
    X,
} from "lucide-react";

import type {
    ProjectScreenshot,
} from "@/types/case-studies";

interface ProjectGalleryProps {
    screenshots: ProjectScreenshot[];
}

export default function ProjectGallery({
    screenshots,
}: ProjectGalleryProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    const [selected, setSelected] =
        useState<ProjectScreenshot | null>(null);

    const [failedImages, setFailedImages] =
        useState<string[]>([]);

    const availableScreenshots = screenshots.filter(
        (image) =>
            image.available &&
            !failedImages.includes(image.src)
    );

    function openImage(image: ProjectScreenshot) {
        setSelected(image);
        dialogRef.current?.showModal();
    }

    function closeImage() {
        dialogRef.current?.close();
    }

    if (availableScreenshots.length === 0) {
        return null;
    }

    return (
        <section
            id="gallery"
            className="scroll-mt-28"
        >

            <div className="mb-8 flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Images size={24} />
                </div>

                <div>
                    <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                        Project Gallery
                    </h2>

                    <p className="mt-2 text-sm text-muted">
                        Explore the application interface
                    </p>
                </div>

            </div>

            <div className="grid gap-5 md:grid-cols-2">

                {availableScreenshots.map((image) => (
                    <button
                        key={image.src}
                        type="button"
                        onClick={() => openImage(image)}
                        aria-label={`Enlarge ${image.caption}`}
                        className="group overflow-hidden rounded-2xl border border-white/10 bg-surface/60 text-left"
                    >

                        <div className="relative aspect-[16/10] overflow-hidden">

                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                sizes="(max-width: 768px) 90vw, 600px"
                                onError={() =>
                                    setFailedImages((previous) => [
                                        ...previous,
                                        image.src,
                                    ])
                                }
                                className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
                            />

                            <div className="absolute right-4 top-4 rounded-xl border border-white/20 bg-background/80 p-3 backdrop-blur">
                                <Maximize2 size={17} />
                            </div>

                        </div>

                        <p className="p-4 text-sm text-muted">
                            {image.caption}
                        </p>

                    </button>
                ))}

            </div>

            {/* Screenshot lightbox */}

            <dialog
                ref={dialogRef}
                aria-label="Project screenshot preview"
                onClose={() => setSelected(null)}
                className="project-lightbox"
            >

                <div className="relative w-full">

                    <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/10 bg-surface p-3 sm:p-4">

                        <p className="safe-wrap text-sm font-medium">
                            {selected?.caption}
                        </p>

                        <button
                            type="button"
                            onClick={closeImage}
                            aria-label="Close screenshot"
                            className="touch-target shrink-0 rounded-xl bg-white/5 p-3 transition-colors hover:bg-white/10"
                        >
                            <X size={20} />
                        </button>

                    </div>

                    {selected && (
                        <div className="relative h-[65dvh] w-full">

                            <Image
                                src={selected.src}
                                alt={selected.alt}
                                fill
                                sizes="95vw"
                                className="object-contain"
                            />

                        </div>
                    )}

                </div>

            </dialog>
        </section>
    );
}
