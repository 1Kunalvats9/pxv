"use client";
import React from "react";
import { useGame } from "@/context/GameContext";
import { IntroStage } from "@/components/stages/IntroStage";
import { Puzzle1 } from "@/components/stages/Puzzle1";
import { QuizStage } from "@/components/stages/QuizStage";
import { ProposalStage } from "@/components/stages/ProposalStage";
import { SuccessStage } from "@/components/stages/SuccessStage";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { AnimatePresence, motion } from "framer-motion";

export const GameWrapper = () => {
    const { stage } = useGame();

    const renderStage = () => {
        switch (stage) {
            case "intro": return <IntroStage />;
            case "puzzle1": return <Puzzle1 />;
            case "quiz": return <QuizStage />;
            case "proposal": return <ProposalStage />;
            case "success": return <SuccessStage />;
            default: return <IntroStage />;
        }
    };

    return (
        <>
            <div className="fixed inset-0 z-0 bg-pink-50/50" />
            <FloatingHearts />
            <div className="relative z-10 w-full h-full">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={stage}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        {renderStage()}
                    </motion.div>
                </AnimatePresence>
            </div>
        </>
    );
};
