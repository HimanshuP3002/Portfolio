
"use client";

import { Suspense, useRef } from "react";

import {
    Billboard,
    RoundedBox,
    Text,
} from "@react-three/drei";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";


const technologies = [
    {
        name: "Python",
        symbol: "Py",
        category: "AI / ML",
        color: "#60A5FA",
        position: [-2.15, 0.85, 0.25],
    },
    {
        name: "Django",
        symbol: "Dj",
        category: "BACKEND",
        color: "#34D399",
        position: [2.15, 0.85, 0.25],
    },
    {
        name: "React",
        symbol: "R",
        category: "FRONTEND",
        color: "#22D3EE",
        position: [-2.15, -0.15, 0.65],
    },
    {
        name: "Next.js",
        symbol: "N",
        category: "FULL STACK",
        color: "#E2E8F0",
        position: [2.15, -0.15, 0.65],
    },
    {
        name: "MongoDB",
        symbol: "M",
        category: "DATABASE",
        color: "#4ADE80",
        position: [0.85, 1.85, -0.15],
    },
    {
        name: "AI / ML",
        symbol: "AI",
        category: "INTELLIGENCE",
        color: "#A78BFA",
        position: [-0.85, 1.85, -0.15],
    },
] as const;


type Technology =
    (typeof technologies)[number];

interface TechnologyPanelProps {
    technology: Technology;
    index: number;
    reducedMotion: boolean;
}

function TechnologyPanel({
    technology,
    index,
    reducedMotion,
}: TechnologyPanelProps) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame(({ clock }) => {
        if (!groupRef.current || reducedMotion) {
            return;
        }

        groupRef.current.position.y =
            technology.position[1] +
            Math.sin(
                clock.getElapsedTime() * 1.3 + index
            ) *
            0.07;
    });

    return (
        <group
            ref={groupRef}
            position={[
                technology.position[0],
                technology.position[1],
                technology.position[2],
            ]}
        >
            <Billboard follow>

                {/* Colored outer frame */}

                <RoundedBox
                    args={[1.16, 0.62, 0.045]}
                    radius={0.02}
                    smoothness={4}
                >
                    <meshBasicMaterial
                        color={technology.color}
                        toneMapped={false}
                    />
                </RoundedBox>

                {/* Dark inner panel */}

                <RoundedBox
                    args={[1.13, 0.59, 0.045]}
                    radius={0.02}
                    smoothness={4}
                    position={[0, 0, 0.012]}
                >
                    <meshBasicMaterial
                        color="#0F172A"
                    />
                </RoundedBox>

                {/* Technology labels */}

                <Suspense fallback={null}>

                    {/* Technology symbol */}

                    <Text
                        position={[0, 0.15, 0.045]}
                        fontSize={0.15}
                        color={technology.color}
                        anchorX="center"
                        anchorY="middle"
                    >
                        {technology.symbol}
                    </Text>

                    {/* Technology name */}

                    <Text
                        position={[0, -0.025, 0.045]}
                        fontSize={0.095}
                        color="#F8FAFC"
                        anchorX="center"
                        anchorY="middle"
                        maxWidth={1}
                    >
                        {technology.name}
                    </Text>

                    {/* Technology category */}

                    <Text
                        position={[0, -0.17, 0.045]}
                        fontSize={0.055}
                        color="#94A3B8"
                        anchorX="center"
                        anchorY="middle"
                        letterSpacing={0.06}
                    >
                        {technology.category}
                    </Text>

                </Suspense>

            </Billboard>
        </group>
    );
}

interface TechnologyPanelsProps {
    reducedMotion?: boolean;
}

export default function TechnologyPanels({
    reducedMotion = false,
}: TechnologyPanelsProps) {
    return (
        <group>
            {technologies.map((technology, index) => (
                <TechnologyPanel
                    key={technology.name}
                    technology={technology}
                    index={index}
                    reducedMotion={reducedMotion}
                />
            ))}
        </group>
    );
}
