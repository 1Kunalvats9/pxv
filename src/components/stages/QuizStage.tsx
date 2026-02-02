"use client";
import React, { useState } from "react";
import { useGame } from "@/context/GameContext";
import { motion, AnimatePresence } from "framer-motion";

type Question = {
    id: number;
    text: string;
    options: string[];
    correctAnswer: string;
    isTrick?: boolean; // For One Piece question
};

const questions: Question[] = [
    {
        id: 1,
        text: "When was our first date?",
        options: ["31st December", "1st January", "2nd January", "14th February"],
        correctAnswer: "1st January"
    },
    {
        id: 2,
        text: "What was the very first gift I gave you in person?",
        options: ["Necklace", "Bracelet", "Drawing", "Stuff toy"],
        correctAnswer: "Drawing"
    },
    {
        id: 3,
        text: "Will you watch One Piece with me? 🏴‍☠️",
        options: ["Yes", "No"],
        correctAnswer: "Yes",
        isTrick: true
    },
    {
        id: 4,
        text: "When was our first Kiss?",
        options: ["25th June", "26th June", "27th June", "1st July"],
        correctAnswer: "26th June"
    }
];

export const QuizStage = () => {
    const { nextStage } = useGame();
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [feedback, setFeedback] = useState<"steady" | "correct" | "wrong">("steady");

    const currentQuestion = questions[currentQuestionIndex];

    const handleAnswer = (option: string) => {
        if (currentQuestion.isTrick && option === "No") {
            // Trick logic: "No" counts as "Yes" or shows a funny message then proceeds
            // Let's make it auto-correct to Yes visually or just accept it
            handleCorrect();
            return;
        }

        if (option === currentQuestion.correctAnswer) {
            handleCorrect();
        } else {
            setFeedback("wrong");
            setTimeout(() => setFeedback("steady"), 500);
        }
    };

    const handleCorrect = () => {
        setFeedback("correct");
        setTimeout(() => {
            setFeedback("steady");
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
            } else {
                nextStage();
            }
        }, 800);
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen w-full max-w-lg mx-auto p-4 text-center">
            <motion.div
                key={currentQuestion.id}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                className="w-full bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border-2 border-pink-200"
            >
                <h2 className="text-3xl text-pink-600 mb-8 font-cute">{currentQuestion.text}</h2>

                <div className="grid grid-cols-1 gap-4">
                    {currentQuestion.options.map((option) => (
                        <motion.button
                            key={option}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleAnswer(option)}
                            className={`p-4 text-xl rounded-xl font-bold transition-all ${feedback === "wrong" ? "shake-animation bg-red-100 text-red-500" :
                                    "bg-pink-100 text-pink-600 hover:bg-pink-200"
                                }`}
                        >
                            {option}
                        </motion.button>
                    ))}
                </div>

                {feedback === "wrong" && (
                    <p className="mt-4 text-red-500 font-bold animate-pulse">Oops! Try again 😜</p>
                )}
            </motion.div>

            {/* Progress dots */}
            <div className="flex gap-2 mt-8">
                {questions.map((q, idx) => (
                    <div
                        key={q.id}
                        className={`w-3 h-3 rounded-full transition-all ${idx === currentQuestionIndex ? "bg-pink-600 scale-125" :
                                idx < currentQuestionIndex ? "bg-pink-300" : "bg-gray-300"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};
