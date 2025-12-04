"use client";

import { motion } from "framer-motion";
import { Countdown } from "@/components/ui/Countdown";
import content from "@/data/content.json";
import { ArrowDown } from "lucide-react";
import { useMode } from "@/context/ModeContext";

export function Hero() {
    const { mode } = useMode();
    const heroContent = content.hero[mode];

    return (
        <section className={`relative min-h-screen flex flex-col items-center justify-center overflow-hidden transition-colors duration-500 ${mode === "sibling"
            ? "bg-gradient-to-br from-orange-50 via-purple-50 to-teal-50"
            : "bg-gradient-to-b from-primary/10 to-background"
            } p-6`}>
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                    className={`absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl ${mode === "sibling" ? "bg-purple-300/40" : "bg-primary/20"
                        }`}
                    animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className={`absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl ${mode === "sibling" ? "bg-teal-300/30" : "bg-secondary/30"
                        }`}
                    animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <div className="z-10 container mx-auto flex flex-col items-center text-center gap-8 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative"
                >
                    <div className={`w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 shadow-xl mx-auto relative transition-colors duration-500 ${mode === "sibling" ? "border-[#FF8E72] bg-white" : "border-white bg-gray-200"
                        }`}>
                        {/* Profile Image */}
                        <img
                            src={mode === "sibling" ? "/images/niyati-rivalry.png" : "/images/niyati-normal.png"}
                            alt="Niyati"
                            className="w-full h-full object-cover transition-opacity duration-500"
                        />
                    </div>
                    <motion.div
                        className={`absolute -bottom-4 -right-4 p-3 rounded-full shadow-lg transition-colors duration-500 ${mode === "sibling" ? "bg-[#FFE858]" : "bg-white"
                            }`}
                        initial={{ rotate: -10, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <span className="text-2xl">{mode === "sibling" ? "🤡" : "✨"}</span>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    <h1 className={`text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-4 transition-colors duration-500 ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                        }`}>
                        {heroContent.headline}
                    </h1>
                    <p className={`text-lg md:text-xl font-light tracking-wide transition-colors duration-500 ${mode === "sibling" ? "text-gray-700" : "text-gray-600"
                        }`}>
                        {heroContent.subtext}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="py-8"
                >
                    <Countdown targetDate={content.birthdayDate} />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                >
                    <button
                        onClick={() => document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' })}
                        className={`px-8 py-3 rounded-full font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2 ${mode === "sibling"
                            ? "bg-[#C084FC] hover:bg-[#C084FC]/90 text-white shadow-purple-500/30"
                            : "bg-primary hover:bg-primary/90 text-gray-900"
                            }`}
                    >
                        {heroContent.cta} <ArrowDown size={18} />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
