"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, X } from "lucide-react";
import content from "@/data/content.json";
import { useMode } from "@/context/ModeContext";

export function Surprise() {
    const { mode } = useMode();
    const surpriseContent = content.surprise[mode];
    const [isOpen, setIsOpen] = useState(false);
    const [quizStep, setQuizStep] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const quizQuestions = [
        {
            question: "What is Niyati's spirit animal?",
            options: ["A graceful swan", "A sleepy sloth", "A loud parrot", "A hungry panda"],
            correct: 1 // Sloth
        },
        {
            question: "What is her hidden talent?",
            options: ["Singing opera", "Burning toast", "Sleeping for 14 hours", "Solving calculus"],
            correct: 2 // Sleeping
        },
        {
            question: "If Niyati was a villain, what would be her crime?",
            options: ["World domination", "Stealing fries", "Jaywalking", "Being too cute"],
            correct: 1 // Stealing fries
        }
    ];

    const handleAnswer = (index: number) => {
        if (index === quizQuestions[quizStep].correct) {
            setScore(score + 1);
        }

        if (quizStep < quizQuestions.length - 1) {
            setQuizStep(quizStep + 1);
        } else {
            setShowResult(true);
        }
    };

    const resetQuiz = () => {
        setQuizStep(0);
        setScore(0);
        setShowResult(false);
    };

    return (
        <section className={`py-20 px-6 overflow-hidden transition-colors duration-500 ${mode === "sibling" ? "bg-white" : "bg-white"
            }`}>
            <div className="container mx-auto max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative z-10"
                >
                    <h2 className={`text-3xl md:text-4xl font-serif font-bold mb-8 ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                        }`}>
                        {surpriseContent.title}
                    </h2>

                    <button
                        onClick={() => setIsOpen(true)}
                        className={`px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-3 mx-auto ${mode === "sibling"
                                ? "bg-[#C084FC] text-white animate-pulse hover:bg-[#C084FC]/90"
                                : "bg-gradient-to-r from-primary to-secondary text-gray-900"
                            }`}
                    >
                        <Gift size={24} /> {surpriseContent.button}
                    </button>
                </motion.div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className={`bg-white rounded-2xl p-8 md:p-12 max-w-2xl w-full relative ${mode === "sibling" ? "border-4 border-[#C084FC]" : ""
                                }`}
                        >
                            <button
                                onClick={() => { setIsOpen(false); resetQuiz(); }}
                                className={`absolute top-4 right-4 hover:scale-110 transition-transform ${mode === "sibling" ? "text-gray-500 hover:text-gray-900" : "text-gray-400 hover:text-gray-600"
                                    }`}
                            >
                                <X size={24} />
                            </button>

                            <h3 className={`text-2xl font-bold mb-6 text-center ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                                }`}>
                                {mode === "sibling" ? "How well do you know Niyati?" : "A Poem for You"}
                            </h3>

                            <div className="prose prose-lg mx-auto">
                                {mode === "sibling" ? (
                                    !showResult ? (
                                        <div className="text-center">
                                            <p className="text-xl mb-6 font-medium text-gray-700">
                                                {quizQuestions[quizStep].question}
                                            </p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {quizQuestions[quizStep].options.map((option, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => handleAnswer(idx)}
                                                        className="p-4 rounded-xl bg-gradient-to-br from-orange-50 to-purple-50 border border-[#FF8E72]/30 hover:bg-gradient-to-br hover:from-teal-50 hover:to-purple-50 hover:border-[#63E2C6] transition-all text-left text-gray-700 hover:text-gray-900"
                                                    >
                                                        {option}
                                                    </button>
                                                ))}
                                            </div>
                                            <p className="mt-6 text-sm text-gray-500">
                                                Question {quizStep + 1} of {quizQuestions.length}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <div className="text-6xl mb-4">
                                                {score === quizQuestions.length ? "🏆" : score === 0 ? "🤡" : "🤔"}
                                            </div>
                                            <h4 className="text-2xl font-bold text-[#C084FC] mb-2">
                                                You scored {score}/{quizQuestions.length}
                                            </h4>
                                            <p className="text-gray-700 mb-6">
                                                {score === quizQuestions.length
                                                    ? "Wow, you're basically her twin (my condolences)."
                                                    : score === 0
                                                        ? "Do you even know her? Or are you just here for cake?"
                                                        : "Not bad, but you can do better."}
                                            </p>
                                            <button
                                                onClick={resetQuiz}
                                                className="px-6 py-2 bg-[#C084FC] rounded-full text-white font-bold hover:bg-[#C084FC]/90 transition-colors"
                                            >
                                                Try Again
                                            </button>
                                        </div>
                                    )
                                ) : (
                                    <p className="text-center italic text-gray-600">
                                        "Twenty years of sunshine,<br />
                                        Twenty years of grace.<br />
                                        The world is a better place,<br />
                                        With a smile upon your face."
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
