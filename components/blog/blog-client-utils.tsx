"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ReadingProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1.5 bg-primary z-[100] origin-left"
            style={{ scaleX }}
        />
    );
}

export function FadeIn({ children, delay = 0, x = 0, y = 30 }: { children: React.ReactNode, delay?: number, x?: number, y?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x, y }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay }}
        >
            {children}
        </motion.div>
    );
}
