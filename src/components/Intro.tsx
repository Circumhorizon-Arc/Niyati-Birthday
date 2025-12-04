"use client";

import { motion } from "framer-motion";
import content from "@/data/content.json";
import { useMode } from "@/context/ModeContext";
import { Heart } from "lucide-react";

export function Intro() {
    const { mode } = useMode();
    const introContent = content.intro[mode];

    return (
        <section id="intro" className="py-20 px-6 bg-white">
            <div className="container mx-auto max-w-3xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex justify-center mb-6">
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Heart className={`${mode === 'sibling' ? 'text-red-600 fill-red-600' : 'text-primary fill-primary'}`} size={40} />
                        </motion.div>
                    </div>

                    <h2 className={`text-3xl md:text-4xl font-serif font-bold mb-6 transition-colors duration-500 ${mode === "sibling" ? "text-red-600 font-comic" : "text-gray-800"
                        }`}>
                        {introContent.title}
                    </h2>
                    <p className={`text-lg md:text-xl leading-relaxed transition-colors duration-500 ${mode === "sibling" ? "text-gray-800 font-medium" : "text-gray-600 font-light"
                        }`}>
                        {introContent.text}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
