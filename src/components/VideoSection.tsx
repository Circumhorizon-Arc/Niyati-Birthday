"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useMode } from "@/context/ModeContext";

export function VideoSection() {
    const { mode } = useMode();

    if (mode === "sibling") return null;

    return (
        <section className="py-20 px-6 bg-secondary/20">
            <div className="container mx-auto max-w-4xl text-center">
                <motion.h2
                    className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Messages from Loved Ones
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Video Placeholder 1 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="aspect-video bg-gray-900 rounded-xl overflow-hidden relative group cursor-pointer shadow-lg"
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Play className="text-white ml-1" size={32} />
                            </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-left">
                            <p className="font-bold">Message from Mom & Dad</p>
                        </div>
                    </motion.div>

                    {/* Video Placeholder 2 */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="aspect-video bg-gray-900 rounded-xl overflow-hidden relative group cursor-pointer shadow-lg"
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Play className="text-white ml-1" size={32} />
                            </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-left">
                            <p className="font-bold">Best Friends Compilation</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
