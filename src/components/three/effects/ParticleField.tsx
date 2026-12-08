
"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
    count?: number;
    reducedMotion?: boolean;
}

export default function ParticleField({
    count = 180,
    reducedMotion = false,
}: ParticleFieldProps) {
    const pointsRef = useRef<THREE.Points>(null);

    const positions = useMemo(() => {
        const array = new Float32Array(count * 3);

        const goldenAngle = Math.PI * (3 - Math.sqrt(5));

        for (let i = 0; i < count; i++) {
            const y = 1 - (2 * (i + 0.5)) / count;
            const radius = Math.sqrt(1 - y * y);
            const angle = goldenAngle * i;

            const distance =
                2.1 + ((i * 17) % 100) / 100 * 1.2;

            array[i * 3] =
                Math.cos(angle) * radius * distance;

            array[i * 3 + 1] = y * distance;

            array[i * 3 + 2] =
                Math.sin(angle) * radius * distance;
        }

        return array;
    }, [count]);

    useFrame((_, delta) => {
        if (pointsRef.current && !reducedMotion) {
            pointsRef.current.rotation.y += delta * 0.025;
            pointsRef.current.rotation.x += delta * 0.01;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>

            <pointsMaterial
                color="#93c5fd"
                size={0.025}
                transparent
                opacity={0.65}
                sizeAttenuation
                depthWrite={false}
            />
        </points>
    );
}
