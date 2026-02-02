"use client";
import React, { useState, useEffect } from "react";
import { useGame } from "@/context/GameContext";
import { motion } from "framer-motion";

export const ProposalStage = () => {
    const { nextStage } = useGame();

    // Use a strictly controlled position state
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
    const [noBtnText, setNoBtnText] = useState("No");
    const [hoverCount, setHoverCount] = useState(0);

    const noTexts = [
        "Are you sure?",
        "Really?",
        "Think again!",
        "Don't break my heart!",
        "I'm cute though!",
        "Last chance!",
        "Why??",
        "You can't mean it!",
        "Pretty please?",
        "Ok, try again!"
    ];

    const moveNoButton = () => {
        // Calculate random position within a reasonable radius but ensure it moves AWAY
        // Simple random for now to avoid complexity, but larger range
        const x = (Math.random() - 0.5) * 500;
        const y = (Math.random() - 0.5) * 500;

        setNoBtnPosition({ x, y });

        const randomText = noTexts[Math.min(hoverCount, noTexts.length - 1)];
        setNoBtnText(randomText);
        setHoverCount(prev => prev + 1);
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-pink-100 p-4 relative overflow-hidden w-full">
            {/* Background decorations could go here */}

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white/80 backdrop-blur-sm p-12 rounded-3xl shadow-2xl text-center max-w-2xl w-full border-4 border-pink-200 z-10"
            >
                <h1 className="text-5xl md:text-7xl mb-8 text-pink-600 font-cute">
                    Will you be my Valentine? 💖
                </h1>

                <div className="flex flex-col md:flex-row gap-8 justify-center items-center mt-12 h-40 relative">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={nextStage}
                        className="px-12 py-4 bg-green-500 text-white text-3xl rounded-full font-bold shadow-lg hover:bg-green-600 transition z-20"
                    >
                        YES! 🥰
                    </motion.button>

                    {/* Container for No button to "float" within/around */}
                    <div className="relative">
                        <motion.button
                            animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            onMouseEnter={moveNoButton} /* Desktop hover */
                            onTouchStart={moveNoButton}  /* Mobile touch */
                            className="px-8 py-3 bg-red-400 text-white text-xl rounded-full font-bold shadow-lg hover:bg-red-500 transition absolute top-0 left-0 min-w-[150px]"
                        >
                            {noBtnText}
                        </motion.button>
                    </div>
                </div>

                <div className="mt-12">
                    <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmM2Z3Zqbmw5Y3E0b3E4b3E4b3E4b3E4b3E4b3E4b3E4/l0HlCqVze6w7F3lzu/giphy.gif" alt="Cute Bear" className="mx-auto rounded-lg h-48 object-contain" />
                    {/* Note: I should probably replace this with a local asset or a more reliable URL later */}
                </div>
            </motion.div>
        </div>
    );
};
