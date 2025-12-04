"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User } from "lucide-react";
import content from "@/data/content.json";
import guestbookData from "@/data/guestbook.json";
import { useMode } from "@/context/ModeContext";

interface Message {
    id: string;
    name: string;
    message: string;
    date: string;
}

export function Guestbook() {
    const { mode } = useMode();
    const guestbookContent = content.guestbook[mode];
    const initialMessages = mode === "sibling" ? guestbookData.sibling : guestbookData.normal;
    const [messages, setMessages] = useState<Message[]>([]);
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        // Use mode-specific localStorage key
        const storageKey = mode === "sibling" ? "guestbook_messages_sibling" : "guestbook_messages_normal";
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            setMessages([...initialMessages, ...JSON.parse(saved)]);
        } else {
            setMessages(initialMessages);
        }
    }, [mode]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !message.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            name,
            message,
            date: new Date().toLocaleDateString('en-GB').split('/').join(' '), // DD MM YYYY format
        };

        const updatedMessages = [...messages, newMessage];
        setMessages(updatedMessages);

        // Persist new messages to mode-specific localStorage
        const storageKey = mode === "sibling" ? "guestbook_messages_sibling" : "guestbook_messages_normal";
        const currentStorage = JSON.parse(localStorage.getItem(storageKey) || "[]");
        localStorage.setItem(storageKey, JSON.stringify([...currentStorage, newMessage]));

        setName("");
        setMessage("");
    };

    return (
        <section className={`py-20 px-6 transition-colors duration-500 ${mode === "sibling" ? "bg-white" : "bg-gray-50"
            }`}>
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className={`text-3xl md:text-4xl font-serif font-bold mb-4 ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                        }`}>
                        {guestbookContent.title}
                    </h2>
                    <p className={`text-lg ${mode === "sibling" ? "text-gray-700" : "text-gray-600"
                        }`}>
                        {mode === "sibling" ? (
                            <>
                                Make it hurt <span className="line-through decoration-[#FF8E72] decoration-2">a little</span>.
                            </>
                        ) : (
                            guestbookContent.subtitle
                        )}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Form */}
                    <div className={`p-8 rounded-2xl shadow-sm h-fit ${mode === "sibling" ? "bg-gradient-to-br from-orange-50 via-purple-50 to-teal-50 border border-[#C084FC]/30" : "bg-white"
                        }`}>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-lg border focus:ring-2 outline-none transition-all ${mode === "sibling"
                                            ? "bg-white border-[#FF8E72]/40 text-gray-900 focus:ring-[#C084FC] focus:border-[#C084FC] placeholder-gray-500"
                                            : "border-gray-200 focus:ring-primary/50 focus:border-primary"
                                        }`}
                                    placeholder="Your name"
                                    required
                                />
                            </div>
                            <div>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className={`w-full px-4 py-2 rounded-lg border focus:ring-2 outline-none transition-all h-32 resize-none ${mode === "sibling"
                                            ? "bg-white border-[#FF8E72]/40 text-gray-900 focus:ring-[#C084FC] focus:border-[#C084FC] placeholder-gray-500"
                                            : "border-gray-200 focus:ring-primary/50 focus:border-primary"
                                        }`}
                                    placeholder={mode === "sibling" ? "Your roast goes here..." : "Write something sweet..."}
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className={`w-full font-medium py-3 rounded-lg transition-all flex items-center justify-center gap-2 ${mode === "sibling"
                                        ? "bg-[#C084FC] hover:bg-[#C084FC]/90 text-white shadow-lg hover:shadow-purple-500/30"
                                        : "bg-primary hover:bg-primary/90 text-gray-900 shadow-md hover:shadow-lg"
                                    }`}
                            >
                                {mode === "sibling" ? "Fire Shots" : "Send Wish"} <Send size={18} />
                            </button>
                        </form>
                    </div>

                    {/* Messages List */}
                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                        <AnimatePresence initial={false}>
                            {[...messages].reverse().map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className={`p-6 rounded-xl shadow-sm border ${mode === "sibling"
                                            ? "bg-white border-[#63E2C6]/30"
                                            : "bg-white border-gray-100"
                                        }`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${mode === "sibling" ? "bg-[#63E2C6]/20 text-[#63E2C6]" : "bg-secondary/50 text-teal-700"
                                            }`}>
                                            <User size={20} />
                                        </div>
                                        <div>
                                            <div className="flex items-baseline gap-2 mb-1">
                                                <h4 className={`font-bold ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                                                    }`}>{msg.name}</h4>
                                                <span className={`text-xs ${mode === "sibling" ? "text-gray-500" : "text-gray-400"
                                                    }`}>{msg.date}</span>
                                            </div>
                                            <p className={`text-sm leading-relaxed ${mode === "sibling" ? "text-gray-700" : "text-gray-600"
                                                }`}>{msg.message}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
