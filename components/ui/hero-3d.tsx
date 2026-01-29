"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
    MeshDistortMaterial,
    GradientTexture,
    PerspectiveCamera,
    Environment,
    Float,
    Text,
    RoundedBox
} from "@react-three/drei";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useTheme } from "next-themes";

// Custom Refractive Sphere Component
function RefractiveSphere({ sentimentColor, eyeProtection }: { sentimentColor: string; eyeProtection: boolean }) {
    const mesh = useRef<THREE.Mesh>(null);
    const { mouse } = useThree();

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, mouse.y * 0.5, 0.1);
            mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, mouse.x * 0.5, 0.1);
            mesh.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
        }
    });

    const finalColor = eyeProtection ? "#fcd34d" : sentimentColor; // Warm tint for eye protection

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={mesh} scale={2}>
                <sphereGeometry args={[1, 64, 64]} />
                <MeshDistortMaterial
                    color={finalColor}
                    speed={1.5}
                    distort={0.4}
                    radius={1}
                    reflectivity={1}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                    metalness={0.2}
                    roughness={0.05}
                >
                    <GradientTexture
                        stops={[0, 1]}
                        colors={['#ffffff', finalColor]}
                    />
                </MeshDistortMaterial>
            </mesh>
        </Float>
    );
}

// 3D Bar Chart Component (Visualizing Competitor Gaps)
function BarChart3D({ scrollProgress }: { scrollProgress: number }) {
    const group = useRef<THREE.Group>(null);

    // Appears as user scrolls to middle (Visibility Index section)
    const barOpacity = scrollProgress > 0.3 ? (scrollProgress - 0.3) * 5 : 0;
    const barScale = scrollProgress > 0.3 ? (scrollProgress - 0.3) * 2 : 0;

    const barData = [
        { label: "You", value: 0.7, color: "#22c55e" },
        { label: "Profound", value: 0.9, color: "#6366f1" },
        { label: "Otterly", value: 0.4, color: "#f43f5e" }
    ];

    return (
        <group ref={group} position={[0, -5 + (scrollProgress * 5), 0]} scale={barScale} visible={barOpacity > 0}>
            {barData.map((bar, i) => (
                <group key={i} position={[(i - 1) * 2.5, 0, 0]}>
                    <RoundedBox args={[1.5, bar.value * 5, 1]} radius={0.2} smoothness={4}>
                        <meshStandardMaterial color={bar.color} opacity={0.8} transparent metalness={0.8} roughness={0.2} />
                    </RoundedBox>
                    <Text
                        position={[0, -3, 0]}
                        fontSize={0.5}
                        color="white"
                        anchorX="center"
                        anchorY="middle"
                    >
                        {bar.label}
                    </Text>
                </group>
            ))}
        </group>
    );
}

// Background Particles
function Particles({ count = 100 }) {
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
        }
        return pos;
    }, [count]);

    return (
        <points>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial size={0.03} color="#ffffff" transparent opacity={0.2} />
        </points>
    );
}

export function Hero3D() {
    const [sentimentColor, setSentimentColor] = useState("#22c55e");
    const { scrollYProgress } = useScroll();
    const { theme } = useTheme();
    const [eyeProtection, setEyeProtection] = useState(false);

    // Transform values for scroll-triggered storytelling
    const sphereScale = useSpring(useTransform(scrollYProgress, [0, 0.4], [1, 0.2]), { stiffness: 100, damping: 30 });
    const sphereOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [1, 0.5, 0]);
    const yOffset = useTransform(scrollYProgress, [0, 0.5], [0, -300]);

    // Spring-smoothed scroll progress for थ्री.js
    const [smoothScroll, setSmoothScroll] = useState(0);
    useEffect(() => {
        return scrollYProgress.onChange(v => setSmoothScroll(v));
    }, [scrollYProgress]);

    useEffect(() => {
        // Detect Eye Protection mode from html class
        const checkEyePro = () => {
            setEyeProtection(document.documentElement.classList.contains('sepia-filter'));
        };
        const observer = new MutationObserver(checkEyePro);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        checkEyePro();
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const loadSentiment = async () => {
            try {
                // Mocking sentiment check: In production this would fetch /api/stats
                setSentimentColor("#22c55e");
            } catch (e) {
                setSentimentColor("#22c55e");
            }
        };
        loadSentiment();
    }, []);

    return (
        <motion.div
            style={{ scale: sphereScale, opacity: sphereOpacity, y: yOffset }}
            className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        >
            <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

                <RefractiveSphere sentimentColor={sentimentColor} eyeProtection={eyeProtection} />
                <BarChart3D scrollProgress={smoothScroll} />
                <Particles count={200} />

                <Environment preset="city" />
            </Canvas>
        </motion.div>
    );
}
