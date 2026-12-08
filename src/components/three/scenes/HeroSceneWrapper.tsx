
"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, type ReactNode } from "react";

function SceneFallback() {
    return (
        <div className="relative flex h-full w-full items-center justify-center">
            <div className="absolute h-64 w-64 rounded-full bg-primary/15 blur-[80px]" />

            <Image
                src="/images/branding/logo-3d.png"
                alt="HP personal brand"
                width={340}
                height={340}
                className="relative h-auto w-[70%] max-w-[340px] object-contain"
            />
        </div>
    );
}

class SceneErrorBoundary extends Component<
    { children: ReactNode },
    { hasError: boolean }
> {
    state = {
        hasError: false,
    };

    static getDerivedStateFromError() {
        return {
            hasError: true,
        };
    }

    render() {
        if (this.state.hasError) {
            return <SceneFallback />;
        }

        return this.props.children;
    }
}

const HeroScene = dynamic(
    () => import("./HeroScene"),
    {
        ssr: false,
        loading: () => (
            <div
                className="flex h-full w-full items-center justify-center"
                aria-hidden="true"
            >
                <div className="h-12 w-12 rounded-full border-2 border-primary/20 border-t-primary motion-safe:animate-spin" />
            </div>
        ),
    }
);

export default function HeroSceneWrapper({ interactive }: { interactive: boolean }) {
    return (
        <div className="relative h-full w-full">
            <SceneErrorBoundary>
                <HeroScene interactive={interactive} />
            </SceneErrorBoundary>
        </div>
    );
}
