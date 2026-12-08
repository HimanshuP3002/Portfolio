
"use client";

import { useRef } from "react";
import {
    RoundedBox,
    useTexture,
} from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const codeLines = [
    { width: 0.75, color: "#C084FC", indent: 0 },
    { width: 1.15, color: "#67E8F9", indent: 0 },
    { width: 0.85, color: "#60A5FA", indent: 0.12 },
    { width: 1.05, color: "#86EFAC", indent: 0.12 },
    { width: 0.65, color: "#FCD34D", indent: 0.24 },
    { width: 0.95, color: "#C084FC", indent: 0.24 },
    { width: 1.2, color: "#60A5FA", indent: 0.12 },
    { width: 0.55, color: "#67E8F9", indent: 0.12 },
    { width: 0.9, color: "#86EFAC", indent: 0 },
    { width: 0.7, color: "#94A3B8", indent: 0 },
];

interface LaptopProps {
    reducedMotion?: boolean;
}

export default function DeveloperLaptop({
    reducedMotion = false,
}: LaptopProps) {
    const cursorRef = useRef<THREE.Mesh>(null);

    const brandTexture = useTexture(
        "/images/branding/logo-flat.svg"
    );

    useFrame(({ clock }) => {
        if (cursorRef.current) {
            cursorRef.current.visible =
                reducedMotion ||
                Math.sin(clock.getElapsedTime() * 3) > 0;
        }
    });

    return (
        <group position={[0, -0.75, 0]}>

            {/* Metallic laptop base */}

            <RoundedBox
                args={[3.2, 0.12, 2.05]}
                radius={0.06}
                smoothness={4}
            >
                <meshStandardMaterial
                    color="#64748B"
                    metalness={0.85}
                    roughness={0.28}
                />
            </RoundedBox>

            {/* Keyboard foundation */}

            <RoundedBox
                args={[2.9, 0.025, 1.05]}
                radius={0.012}
                position={[0, 0.07, -0.25]}
            >
                <meshStandardMaterial
                    color="#111827"
                    metalness={0.4}
                    roughness={0.5}
                />
            </RoundedBox>

            {/* Individual keyboard keys */}

            {Array.from({ length: 5 }, (_, row) =>
                Array.from({ length: 14 }, (_, col) => (
                    <mesh
                        key={`${row}-${col}`}
                        position={[
                            -1.3 + col * 0.2,
                            0.1,
                            -0.66 + row * 0.18,
                        ]}
                    >
                        <boxGeometry
                            args={[0.165, 0.045, 0.135]}
                        />

                        <meshStandardMaterial
                            color="#1E293B"
                            emissive="#2563EB"
                            emissiveIntensity={0.15}
                            metalness={0.35}
                            roughness={0.4}
                        />
                    </mesh>
                ))
            )}

            {/* Trackpad */}

            <RoundedBox
                args={[0.95, 0.025, 0.5]}
                radius={0.012}
                position={[0, 0.075, 0.65]}
            >
                <meshStandardMaterial
                    color="#94A3B8"
                    metalness={0.8}
                    roughness={0.35}
                />
            </RoundedBox>

            {/* Front blue accent */}

            <mesh position={[0, 0, 1.03]}>
                <boxGeometry args={[2.7, 0.015, 0.01]} />

                <meshBasicMaterial
                    color="#38BDF8"
                    toneMapped={false}
                />
            </mesh>

            {/* Laptop display */}

            <group
                position={[0, 0.06, -0.98]}
                rotation={[-0.16, 0, 0]}
            >
                {/* Metallic screen housing */}

                <RoundedBox
                    args={[3.2, 1.95, 0.11]}
                    radius={0.05}
                    smoothness={4}
                    position={[0, 0.975, 0]}
                >
                    <meshStandardMaterial
                        color="#475569"
                        metalness={0.85}
                        roughness={0.25}
                    />
                </RoundedBox>

                {/* Dark display */}

                <mesh position={[0, 0.975, 0.061]}>
                    <planeGeometry args={[3.02, 1.77]} />

                    <meshBasicMaterial color="#080F20" />
                </mesh>

                {/* Editor title bar */}

                <mesh position={[0, 1.78, 0.065]}>
                    <planeGeometry args={[3.02, 0.16]} />

                    <meshBasicMaterial color="#1E293B" />
                </mesh>

                {/* Window controls */}

                {["#FB7185", "#FBBF24", "#34D399"].map(
                    (color, index) => (
                        <mesh
                            key={color}
                            position={[
                                -1.35 + index * 0.12,
                                1.78,
                                0.07,
                            ]}
                        >
                            <circleGeometry args={[0.035, 16]} />

                            <meshBasicMaterial color={color} />
                        </mesh>
                    )
                )}

                {/* Editor sidebar */}

                <mesh position={[-1.15, 0.9, 0.066]}>
                    <planeGeometry args={[0.65, 1.58]} />

                    <meshBasicMaterial color="#101B2E" />
                </mesh>

                {/* File explorer lines */}

                {Array.from({ length: 8 }, (_, index) => (
                    <mesh
                        key={index}
                        position={[
                            -1.18,
                            1.5 - index * 0.16,
                            0.071,
                        ]}
                    >
                        <planeGeometry
                            args={[
                                0.32 + (index % 3) * 0.05,
                                0.025,
                            ]}
                        />

                        <meshBasicMaterial
                            color={
                                index === 2
                                    ? "#60A5FA"
                                    : "#475569"
                            }
                        />
                    </mesh>
                ))}

                {/* Syntax-highlighted code */}

                {codeLines.map((line, index) => (
                    <mesh
                        key={index}
                        position={[
                            -0.6 +
                            line.indent +
                            line.width / 2,
                            1.52 - index * 0.12,
                            0.073,
                        ]}
                    >
                        <planeGeometry
                            args={[line.width, 0.027]}
                        />

                        <meshBasicMaterial
                            color={line.color}
                            toneMapped={false}
                        />
                    </mesh>
                ))}

                {/* Blinking editor cursor */}

                <mesh
                    ref={cursorRef}
                    position={[0.15, 0.35, 0.074]}
                >
                    <planeGeometry args={[0.025, 0.09]} />

                    <meshBasicMaterial color="#F8FAFC" />
                </mesh>

                {/* Editor status bar */}

                <mesh position={[0, 0.14, 0.067]}>
                    <planeGeometry args={[3.02, 0.1]} />

                    <meshBasicMaterial color="#1D4ED8" />
                </mesh>

                {/* Personalized HP branding */}

                <mesh position={[1.24, 0.43, 0.075]}>
                    <planeGeometry args={[0.3, 0.3]} />

                    <meshBasicMaterial
                        map={brandTexture}
                        transparent
                        depthWrite={false}
                        toneMapped={false}
                    />
                </mesh>

                {/* Webcam */}

                <mesh position={[0, 1.91, 0.061]}>
                    <circleGeometry args={[0.022, 16]} />

                    <meshBasicMaterial color="#0F172A" />
                </mesh>
            </group>
        </group>
    );
}
