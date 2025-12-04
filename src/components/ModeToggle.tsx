"use client";

import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { Sparkles, Flame } from "lucide-react";

export function ModeToggle() {
    const { mode, toggleMode } = useMode();

    return (
        <button
            onClick={toggleMode}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 shadow-lg ${mode === "sibling"
                    ? "bg-red-600 text-white hover:bg-red-700 hover:scale-105"
                    : "bg-white text-gray-800 hover:bg-gray-50 hover:scale-105"
                }`}
        >
            <div className="relative w-6 h-6">
                <motion.div
                    initial={{ opacity: 1, scale: 1 }}
                    animate={{
                        opacity: mode === "sibling" ? 0 : 1,
                        scale: mode === "sibling" ? 0 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <Sparkles size={20} className="text-yellow-500" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                        opacity: mode === "sibling" ? 1 : 0,
                        scale: mode === "sibling" ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <Flame size={20} className="text-yellow-300" />
                </motion.div>
            </div>
            <span className="font-medium">
                {mode === "sibling" ? "Rivalry Mode" : "Sweet Mode"}
            </span>
        </button>
    );
}
