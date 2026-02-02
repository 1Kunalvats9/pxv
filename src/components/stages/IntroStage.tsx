"use client";
import React from "react";
import { useGame } from "@/context/GameContext";
import { motion } from "framer-motion";

export const IntroStage = () => {
    const { nextStage } = useGame();

    return (
        <div className="flex flex-col items-center justify-center h-screen text-center p-4 bg-pink-50">
            <motion.div
                animate={{ scale: [0.9, 1] }}
                transition={{ duration: 0.8 }}
                className="mb-8"
            >
                <div className="text-9xl animate-bounce filter drop-shadow-xl cursor-default">
                    🐻
                </div>
            </motion.div>

            <motion.h1
                animate={{ y: 0, opacity: 1 }}
                className="text-5xl md:text-7xl text-pink-600 mb-4 font-cute drop-shadow-sm"
            >
                Hey poookiee piee! 💖
            </motion.h1>

            <motion.p
                animate={{ opacity: 1 }}
                className="text-xl md:text-2xl text-gray-600 mb-12 max-w-lg font-medium"
            >
                Take every step carefully ahead... 👀 <br />
                <span className="text-sm text-pink-400 mt-2 block">(I put a lot of love in this!)</span>
            </motion.p>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextStage}
                className="px-8 py-4 bg-pink-500 text-white rounded-full text-2xl font-bold hover:bg-pink-600 transition shadow-lg hover:shadow-pink-300/50"
            >
                I'm Ready! 🚀
            </motion.button>
        </div>
    );
};
