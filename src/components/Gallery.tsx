"use client";

import { motion } from "framer-motion";
import galleryData from "@/data/gallery.json";
import { useMode } from "@/context/ModeContext";

export function Gallery() {
    const { mode } = useMode();

    return (
        <section className={`py-20 px-6 transition-colors duration-500 ${mode === "sibling" ? "bg-gradient-to-br from-purple-50 via-orange-50 to-teal-50" : "bg-white"
            }`}>
            <div className="container mx-auto max-w-6xl">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`text-3xl md:text-4xl font-serif font-bold text-center mb-16 ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                        }`}
                >
                    {mode === "sibling" ? "Evidence Locker" : "Cherished Memories"}
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {galleryData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative group overflow-hidden rounded-xl shadow-md aspect-square ${mode === "sibling" ? "rotate-1 hover:-rotate-1 transition-transform border-2 border-[#C084FC]/40" : ""
                                }`}
                        >
                            {/* Placeholder for images */}
                            <img
                                src={mode === "sibling" && (item as any).srcSibling ? (item as any).srcSibling : item.src}
                                alt={mode === "sibling" ? item.captionSibling : item.caption}
                                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${mode === "sibling" ? "bg-purple-100" : "bg-gray-200"}`}
                            />

                            <div className={`absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6`}>
                                <p className={`font-medium text-lg ${mode === "sibling" ? "text-[#63E2C6]" : "text-white"
                                    }`}>
                                    {mode === "sibling" && item.captionSibling ? item.captionSibling : item.caption}
                                </p>
                            </div>

                            {mode === "sibling" && (
                                <div className="absolute top-2 right-2 bg-[#FFE858] text-[#1A2B55] text-xs font-bold px-2 py-1 rounded shadow-lg transform rotate-12">
                                    LOL
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
