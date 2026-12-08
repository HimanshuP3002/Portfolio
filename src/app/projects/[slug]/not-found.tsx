
import Link from "next/link";

import {
    FolderSearch,
    ArrowLeft,
    Home,
} from "lucide-react";

export default function NotFound() {
    return (
        <main
            id="main-content"
            className="container-custom flex min-h-screen items-center justify-center pb-20 pt-32"
        >

            <div className="glass-card w-full max-w-xl p-8 text-center sm:p-14">

                <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl border border-primary/20 bg-primary/10 text-primary">
                    <FolderSearch
                        size={44}
                        strokeWidth={1.5}
                    />
                </div>

                <p className="mb-4 font-mono text-sm tracking-widest text-accent">
                    ERROR / 404
                </p>

                <h1 className="font-display text-4xl font-bold sm:text-5xl">
                    Project Not Found.
                </h1>

                <p className="mt-5 leading-relaxed text-muted">
                    This project may be unavailable,
                    unpublished or moved to another location.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">

                    <Link
                        href="/#projects"
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950"
                    >
                        <ArrowLeft size={17} />
                        View Projects
                    </Link>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm"
                    >
                        <Home size={17} />
                        Homepage
                    </Link>

                </div>
            </div>
        </main>
    );
}
