
"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { usePageVisibility } from "@/hooks/usePageVisibility";
import Image from "next/image";

import CommandCenter from "@/components/three/models/CommandCenter";
import ParticleField from "@/components/three/effects/ParticleField";



function ResponsiveCamera() {
    const { camera, size, invalidate } = useThree();

    useEffect(() => {
        const aspect =
            size.width / Math.max(size.height, 1);

        const distance = Math.max(
            6.8,
            8.0 / aspect
        );

        camera.position.set(
            0,
            2.3,
            distance
        );

        camera.lookAt(0, 0.45, 0);

        camera.updateProjectionMatrix();

        invalidate();
    }, [camera, size.width, size.height, invalidate]);

    return null;
}



export default function HeroScene({ interactive = true }: { interactive?: boolean }) {
    const reducedMotion = usePrefersReducedMotion();
    const isPageVisible = usePageVisibility();
    const isMobile = useMediaQuery("(max-width: 48rem)");
    const isTouchDevice = useMediaQuery("(hover: none), (pointer: coarse)");

    const containerRef = useRef<HTMLDivElement>(null);

    const [isVisible, setIsVisible] = useState(true);
    const shouldAnimate =
        isPageVisible &&
        isVisible &&
        !reducedMotion;

    useEffect(() => {
        const element = containerRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.05,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={containerRef}
            className="h-full w-full"
        >
            <Canvas
                camera={{
                    position: [0, 1.8, 8],
                    fov: 45,
                    near: 0.1,
                    far: 100,
                }}
                dpr={isMobile || isTouchDevice ? 1 : [1, 1.5]}
                frameloop={shouldAnimate ? "always" : "demand"}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "default",
                }}
                fallback={
                    <div className="flex h-full items-center justify-center">
                        <Image
                            src="/images/branding/logo-3d.png"
                            alt="HP developer branding"
                            width={300}
                            height={300}
                            className="h-auto w-[70%] object-contain"
                        />
                    </div>
                }
            >
                <ResponsiveCamera />

                {/* Ambient lighting */}

                <ambientLight intensity={0.9} />

                {/* Main studio light */}

                <directionalLight
                    position={[3, 6, 5]}
                    intensity={3}
                    color="#FFFFFF"
                />

                {/* Electric blue lighting */}

                <pointLight
                    position={[-4, 2, 3]}
                    color="#3B82F6"
                    intensity={35}
                    distance={12}
                />

                {/* Violet rim lighting */}

                <pointLight
                    position={[4, 2, -2]}
                    color="#8B5CF6"
                    intensity={30}
                    distance={12}
                />

                {/* Cyan fill lighting */}

                <pointLight
                    position={[0, 4, 1]}
                    color="#22D3EE"
                    intensity={18}
                    distance={10}
                />

                {/* Main interactive 3D model */}

                <CommandCenter reducedMotion={!shouldAnimate} interactive={interactive} />

                {/* Ambient data particles */}

                <ParticleField
                    count={120}
                    reducedMotion={!shouldAnimate}
                />
            </Canvas>
        </div>
    );
}
