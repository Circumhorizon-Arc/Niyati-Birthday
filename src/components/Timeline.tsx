"use client";

import { motion } from "framer-motion";
import timelineData from "@/data/timeline.json";
import { useMode } from "@/context/ModeContext";

export function Timeline() {
    const { mode } = useMode();

    return (
        <section className={`py-20 px-6 transition-colors duration-500 ${mode === "sibling" ? "bg-white" : "bg-gray-50"
            }`}>
            <div className="container mx-auto max-w-5xl">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`text-3xl md:text-5xl font-serif font-bold text-center mb-20 ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                        }`}
                >
                    {mode === "sibling" ? "The Timeline of Chaos" : "Journey Through Time"}
                </motion.h2>

                <div className="relative">
                    {/* Center Line */}
                    <div className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-1 transform md:-translate-x-1/2 ${mode === "sibling" ? "bg-[#C084FC]/40" : "bg-primary/30"
                        }`}></div>

                    {timelineData.map((event, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`mb-16 flex flex-col md:flex-row items-start md:items-center w-full relative ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Spacer */}
                            <div className="hidden md:block w-5/12"></div>

                            {/* Dot */}
                            <div className={`absolute left-4 md:left-1/2 w-6 h-6 rounded-full transform -translate-x-1/2 border-4 z-10 transition-colors duration-500 ${mode === "sibling"
                                    ? "bg-white border-[#63E2C6]"
                                    : "bg-white border-primary shadow-md"
                                }`}></div>

                            {/* Content Card */}
                            <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                                }`}>
                                <div className={`p-6 md:p-8 rounded-2xl transition-all duration-300 relative group ${mode === "sibling"
                                        ? "bg-gradient-to-br from-orange-50 via-purple-50 to-teal-50 border border-[#FF8E72]/30 hover:border-[#C084FC] hover:-translate-y-1 hover:shadow-lg"
                                        : "bg-white shadow-sm hover:shadow-xl hover:-translate-y-1"
                                    }`}>
                                    <span className={`inline-block px-4 py-1 rounded-full text-sm font-bold mb-3 ${mode === "sibling"
                                            ? "bg-[#FFE858] text-[#1A2B55]"
                                            : "bg-primary/10 text-primary-dark"
                                        }`}>
                                        {event.year}
                                    </span>
                                    <h3 className={`text-xl md:text-2xl font-bold mb-2 ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                                        }`}>
                                        {mode === "sibling" && event.titleSibling ? event.titleSibling : event.title}
                                    </h3>
                                    <p className={`text-base md:text-lg leading-relaxed ${mode === "sibling" ? "text-gray-700" : "text-gray-600"
                                        }`}>
                                        {mode === "sibling" && event.descriptionSibling ? event.descriptionSibling : event.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
