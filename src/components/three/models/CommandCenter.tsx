
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import DeveloperLaptop from "./DeveloperLaptop";
import TechnologyPanels from "./TechnologyPanels";

interface CommandCenterProps {
    reducedMotion?: boolean;
    interactive?: boolean;
}

export default function CommandCenter({
    reducedMotion = false,
    interactive = true,
}: CommandCenterProps) {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (!groupRef.current || reducedMotion) return;

        const time = state.clock.getElapsedTime();

        // Mouse-responsive horizontal rotation

        groupRef.current.rotation.y = THREE.MathUtils.damp(
            groupRef.current.rotation.y,
            -0.18 + (interactive ? state.pointer.x * 0.35 : Math.sin(time * 0.22) * 0.08),
            3,
            delta
        );

        // Mouse-responsive vertical rotation

        groupRef.current.rotation.x = THREE.MathUtils.damp(
            groupRef.current.rotation.x,
            interactive ? -state.pointer.y * 0.15 : 0,
            3,
            delta
        );

        // Smooth floating animation

        groupRef.current.position.y =
            Math.sin(time * 0.8) * 0.055;
    });

    return (
        <group
            ref={groupRef}
            rotation={[0, -0.18, 0]}
        >
            {/* Main developer laptop */}

            <DeveloperLaptop
                reducedMotion={reducedMotion}
            />

            {/* Floating technology ecosystem */}

            <TechnologyPanels
                reducedMotion={reducedMotion}
            />

            {/* Premium floating platform */}

            <group position={[0, -1.15, 0]}>

                {/* Metallic platform */}

                <mesh>
                    <cylinderGeometry
                        args={[1.9, 2.05, 0.06, 64]}
                    />

                    <meshStandardMaterial
                        color="#0F172A"
                        metalness={0.8}
                        roughness={0.3}
                        transparent
                        opacity={0.85}
                    />
                </mesh>

                {/* Outer electric blue ring */}

                <mesh
                    rotation={[Math.PI / 2, 0, 0]}
                    position={[0, 0.04, 0]}
                >
                    <torusGeometry
                        args={[1.96, 0.012, 8, 100]}
                    />

                    <meshBasicMaterial
                        color="#3B82F6"
                        toneMapped={false}
                    />
                </mesh>

                {/* Inner violet ring */}

                <mesh
                    rotation={[Math.PI / 2, 0, 0]}
                    position={[0, 0.04, 0]}
                >
                    <torusGeometry
                        args={[1.65, 0.008, 8, 100]}
                    />

                    <meshBasicMaterial
                        color="#8B5CF6"
                        transparent
                        opacity={0.7}
                        toneMapped={false}
                    />
                </mesh>

                {/* Additional cyan accent ring */}

                <mesh
                    rotation={[Math.PI / 2, 0, 0]}
                    position={[0, -0.08, 0]}
                >
                    <torusGeometry
                        args={[1.8, 0.008, 8, 80]}
                    />

                    <meshBasicMaterial
                        color="#22D3EE"
                        transparent
                        opacity={0.4}
                        toneMapped={false}
                    />
                </mesh>

            </group>
        </group>
    );
}
