"use client";
import React, { useState, useEffect } from "react";
import { useGame } from "@/context/GameContext";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Mail, Send } from "lucide-react";

export const Puzzle1 = () => {
    const { nextStage } = useGame();
    const [heartsCollected, setHeartsCollected] = useState(0);
    const [showEnvelope, setShowEnvelope] = useState(false);
    const [isExploding, setIsExploding] = useState(false);

    const handleHeartClick = (id: number) => {
        setHeartsCollected((prev) => prev + 1);
    };

    useEffect(() => {
        if (heartsCollected >= 5 && !isExploding) {
            setIsExploding(true);

            // 1. Massive Heart Explosion
            const duration = 3000;
            const end = Date.now() + duration;

            const frame = () => {
                const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
                const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

                confetti({
                    particleCount: 50,
                    spread: 100,
                    origin: { y: 0.6 },
                    colors: ['#ff0000', '#ffa500', '#ff69b4', '#ff1493', '#db7093'],
                    // @ts-ignore
                    shapes: ['heart'],
                    scalar: 2
                });

                confetti({
                    particleCount: 20,
                    angle: 270,
                    spread: 180,
                    origin: { y: -0.1 },
                    colors: ['#ffc0cb', '#ff69b4', '#ff1493'],
                    // @ts-ignore
                    shapes: ['heart'],
                    scalar: 1.5,
                    drift: 1
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                } else {
                    // 2. Transition to Envelope
                    setShowEnvelope(true);
                }
            };
            frame();
        }
    }, [heartsCollected, isExploding]);

    const handleEnvelopeComplete = () => {
        setTimeout(nextStage, 1000);
    };

    const hearts = [1, 2, 3, 4, 5];

    return (
        <div className="flex flex-col items-center justify-center h-screen relative bg-pink-50 overflow-hidden w-full">
            {!showEnvelope ? (
                <div className="absolute inset-0 z-10 w-full h-full">
                    <div className="flex flex-col items-center justify-center h-full">
                        <h2 className="text-4xl text-pink-600 mb-8 font-bold font-cute z-20 pointer-events-none select-none">
                            Collect all my love! ({heartsCollected}/5)
                        </h2>
                        {isExploding && (
                            <motion.h3
                                initial={{ scale: 0 }}
                                animate={{ scale: 1.2 }}
                                className="text-3xl z-500 text-red-500 font-bold bg-white/80 p-4 rounded-xl shadow-lg z-30"
                            >
                                HAHAHA you thought that was all my love?! 😈💖
                            </motion.h3>
                        )}
                    </div>

                    {!isExploding && hearts.map((id) => (
                        <HeartButton key={id} id={id} onClick={() => handleHeartClick(id)} />
                    ))}
                </div>
            ) : (
                <EnvelopeAnimation onComplete={handleEnvelopeComplete} />
            )}
        </div>
    );
};

const EnvelopeAnimation = ({ onComplete }: { onComplete: () => void }) => {
    useEffect(() => {
        const timer = setTimeout(onComplete, 4000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ y: -500, opacity: 0, scale: 0.5 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center justify-center z-20"
        >
            <motion.div
                animate={{
                    rotate: [0, -5, 5, 0],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 0.5, repeat: 2, repeatDelay: 1 }}
            >
                <Mail size={150} className="text-pink-600 mb-4" />
            </motion.div>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-2xl text-pink-700 font-bold text-center bg-white/50 p-6 rounded-xl backdrop-blur-sm max-w-md"
            >
                Don't worry, your pookie is here and will do the work for you! 💌💨
            </motion.p>
        </motion.div>
    );
};

const HeartButton = ({ id, onClick }: { id: number, onClick: () => void }) => {
    const [clicked, setClicked] = useState(false);

    // Random position (fixed once mounted largely)
    const [pos, setPos] = useState({ top: 0, left: 0 });

    useEffect(() => {
        setPos({
            top: Math.random() * 70 + 15,
            left: Math.random() * 80 + 10
        });
    }, []);

    if (clicked) return null;

    return (
        <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="absolute z-20 text-red-500 drop-shadow-md"
            style={{ top: `${pos.top}%`, left: `${pos.left}%` }}
            onClick={() => {
                setClicked(true);
                onClick();
            }}
        >
            <Heart size={64} fill="currentColor" />
        </motion.button>
    );
};
