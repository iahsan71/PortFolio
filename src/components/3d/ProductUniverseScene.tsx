"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ORBIT_COLORS, tokens } from "../../lib/designTokens";
import { PRODUCTS } from "../../lib/products";

// Procedural geometry only: no model files, no textures.

function mulberry32(seed: number) {
    let a = seed;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function Core() {
    const ref = useRef<THREE.Group>(null);
    useFrame((_, dt) => {
        if (ref.current) {
            ref.current.rotation.y += dt * 0.25;
            ref.current.rotation.x += dt * 0.08;
        }
    });
    return (
        <group ref={ref}>
            <mesh>
                <icosahedronGeometry args={[1, 1]} />
                <meshBasicMaterial color={tokens.cyan} wireframe />
            </mesh>
            <mesh>
                <icosahedronGeometry args={[0.55, 0]} />
                <meshStandardMaterial color={tokens.primary} emissive={tokens.primary} emissiveIntensity={0.6} />
            </mesh>
        </group>
    );
}

function Orbit({ index, segments, still, onHover, hovered }: { index: number; segments: number; still: boolean; onHover: (i: number | null) => void; hovered: number | null }) {
    const [over, setOver] = React.useState(false);
    const hot = over || hovered === index;
    const radius = 2.1 + index * 0.55;
    const tilt = (index - 2) * 0.22;
    const body = useRef<THREE.Mesh>(null);
    const speed = 0.55 - index * 0.07;
    useFrame(({ clock }) => {
        // A still frame (reduced motion) freezes the bodies at fixed, spread-out angles.
        const t = (still ? 0 : clock.getElapsedTime() * speed) + index * 1.3;
        if (body.current) {
            body.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
            const target = hot ? 1.9 : 1;
            body.current.scale.lerp(new THREE.Vector3(target, target, target), 0.2);
        }
    });
    const color = ORBIT_COLORS[index % ORBIT_COLORS.length];
    return (
        <group rotation={[Math.PI / 2.4 + tilt, 0, tilt * 0.6]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[radius, 0.006, 6, segments]} />
                <meshBasicMaterial color={color} transparent opacity={0.45} />
            </mesh>
            <mesh
                ref={body}
                onClick={(e) => {
                    e.stopPropagation();
                    window.location.href = PRODUCTS[index].url;
                }}
                onPointerOver={(e) => {
                    e.stopPropagation();
                    setOver(true);
                    onHover(index);
                    document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                    setOver(false);
                    onHover(null);
                    document.body.style.cursor = "";
                }}
            >
                {index % 2 ? <octahedronGeometry args={[0.18, 0]} /> : <icosahedronGeometry args={[0.17, 0]} />}
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
            </mesh>
        </group>
    );
}

function Particles({ count }: { count: number }) {
    const ref = useRef<THREE.Points>(null);
    const positions = useMemo(() => {
        const rand = mulberry32(42);
        const arr = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const r = 4 + rand() * 3;
            const theta = rand() * Math.PI * 2;
            const phi = Math.acos(2 * rand() - 1);
            arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            arr[i * 3 + 1] = r * Math.cos(phi);
            arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        }
        return arr;
    }, [count]);
    useFrame((_, dt) => {
        if (ref.current) ref.current.rotation.y += dt * 0.02;
    });
    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial size={0.03} color={tokens.text} transparent opacity={0.6} sizeAttenuation depthWrite={false} />
        </points>
    );
}

export interface SceneProps {
    /** false pauses rendering completely (offscreen or hidden tab) */
    active: boolean;
    /** fewer particles, lower pixel ratio, coarser rings */
    lowPower: boolean;
    onReady: () => void;
    /** reduced motion: draw one frame, then stop */
    still?: boolean;
    onHover?: (i: number | null) => void;
    /** index of the product highlighted from outside (legend link hover/focus) */
    hovered?: number | null;
}

export default function ProductUniverseScene({ active, lowPower, onReady, still = false, onHover = () => {}, hovered = null }: SceneProps) {
    // Reduced motion: let a few frames draw (materials compile, the fade-in finishes),
    // then stop the render loop completely so the last frame stays on screen.
    const [frozen, setFrozen] = React.useState(false);
    React.useEffect(() => {
        if (!still) return;
        const t = setTimeout(() => setFrozen(true), 1200);
        return () => clearTimeout(t);
    }, [still]);

    return (
        <Canvas
            className="lab-stage__canvas"
            frameloop={still ? (frozen ? "never" : "demand") : active ? "always" : "never"}
            dpr={lowPower ? 1 : [1, 1.75]}
            camera={{ position: [0, 1.4, 10], fov: 45 }}
            gl={{ antialias: !lowPower, alpha: true, powerPreference: lowPower ? "low-power" : "default" }}
            shadows={false}
            onCreated={onReady}
        >
            <ambientLight intensity={0.5} />
            <pointLight position={[4, 4, 4]} intensity={30} color={tokens.cyan} />
            <Core />
            {[0, 1, 2, 3, 4].map((i) => (
                <Orbit key={i} index={i} segments={lowPower ? 48 : 96} still={still} onHover={onHover} hovered={hovered} />
            ))}
            <Particles count={lowPower ? 150 : 600} />
        </Canvas>
    );
}
