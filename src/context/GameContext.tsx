"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type GameStage =
    | "intro"
    | "puzzle1"
    | "quiz"
    | "proposal"
    | "success";

interface GameContextType {
    stage: GameStage;
    setStage: (stage: GameStage) => void;
    nextStage: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error("useGame must be used within a GameProvider");
    }
    return context;
};

export const GameProvider = ({ children }: { children: ReactNode }) => {
    const [stage, setStage] = useState<GameStage>("intro");

    const nextStage = () => {
        if (stage === "intro") setStage("puzzle1");
        else if (stage === "puzzle1") setStage("quiz");
        else if (stage === "quiz") setStage("proposal");
        else if (stage === "proposal") setStage("success");
    };

    return (
        <GameContext.Provider value={{ stage, setStage, nextStage }}>
            {children}
        </GameContext.Provider>
    );
};
