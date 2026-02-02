"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const FloatingHearts = () => {
    // Use a fixed count of hearts for background ambiance
    const [hearts, setHearts] = useState<number[]>([]);

    useEffect(() => {
        // Initialize hearts only on client to avoid hydration mismatch
        const heartIds = Array.from({ length: 15 }, (_, i) => i);
        setHearts(heartIds);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((id) => (
                <Heart key={id} />
            ))}
        </div>
    );
};

const Heart = () => {
    // Randomize initial position and animation duration constants
    // We use stable randoms by using useState initialization if needed, 
    // but for simple visual effect, re-render randomization is okay-ish if controlled.
    // Better: calculate randoms once.

    const randomLeft = Math.random() * 100;
    const randomDuration = Math.random() * 10 + 10; // 10-20s slow float
    const randomDelay = Math.random() * 10;
    const size = Math.random() * 20 + 10; // 10-30px

    return (
        <motion.div
            initial={{ y: "110vh", opacity: 0, scale: 0 }}
            animate={{
                y: "-10vh",
                opacity: [0, 1, 1, 0],
                rotate: [0, 360],
                scale: [0.5, 1, 0.5]
            }}
            transition={{
                duration: randomDuration,
                delay: randomDelay,
                repeat: Infinity,
                ease: "linear"
            }}
            className="absolute text-pink-300/30"
            style={{ left: `${randomLeft}%`, fontSize: size }}
        >
            ❤️
        </motion.div>
    );
};
