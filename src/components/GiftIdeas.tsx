"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Download, ExternalLink, X } from "lucide-react";
import { useMode } from "@/context/ModeContext";

interface GiftItem {
    title: string;
    description: string;
    icon: any;
    action: string;
    detailContent: string;
}

export function GiftIdeas() {
    const { mode } = useMode();
    const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);

    const normalGifts: GiftItem[] = [
        {
            title: "Chore Day Coupon",
            description: "Redeem this for a full day of me doing your chores. No questions asked!",
            icon: <Download size={24} />,
            action: "Download PDF",
            detailContent: "🎟️ **Chore Day Coupon**\n\nThis coupon entitles you to ONE (1) full day of chore-free living!\n\n**Valid for:**\n• Doing the dishes\n• Laundry (washing, drying, and folding)\n• Cleaning your room\n• Making your bed\n• Taking out the trash\n• Any other reasonable household chore\n\n**Terms & Conditions:**\n• Must be redeemed within 1 year\n• 24-hour advance notice required\n• Cannot be used on exam days (nice try!)\n• Non-transferable\n\nMade with love (and a little reluctance) by Anant 💝"
        },
        {
            title: "Wishlist Item",
            description: "That handbag you've been eyeing for months.",
            icon: <ExternalLink size={24} />,
            action: "View Item",
            detailContent: "👜 **Your Dream Handbag**\n\nYou know the one... the bag you've been dropping hints about for months!\n\n**What you're getting:**\n• That gorgeous handbag you keep showing me\n• In your favorite color\n• From that brand you love\n• Gift wrapped beautifully\n\n**Why you deserve it:**\nBecause you're turning 20 and you're amazing! Plus, I'm tired of hearing about it 😄\n\n**Delivery:**\nComing soon to your doorstep!\n\nYour wish is my command ✨"
        },
        {
            title: "Spa Day",
            description: "A full day of relaxation and pampering on us.",
            icon: <Gift size={24} />,
            action: "View Details",
            detailContent: "🧖‍♀️ **Luxury Spa Day Experience**\n\nA full day of pure relaxation and pampering awaits you!\n\n**Your spa package includes:**\n• Full body massage (60 minutes)\n• Facial treatment\n• Manicure & Pedicure\n• Hair treatment and styling\n• Healthy spa lunch\n• Access to sauna and steam room\n• Relaxation lounge with refreshments\n\n**Location:**\nPremium spa of your choice\n\n**Duration:**\nFull day (9 AM - 5 PM)\n\n**Valid:**\nAnytime within the next 6 months\n\nBecause you deserve to be pampered! 💆‍♀️"
        }
    ];

    const siblingGifts: GiftItem[] = [
        {
            title: "A High Five",
            description: "Redeemable whenever I feel like it.",
            icon: <Gift size={24} />,
            action: "Claim Now",
            detailContent: "✋ **Premium High Five Coupon**\n\nCongratulations! You've unlocked the privilege of receiving ONE (1) high five from yours truly.\n\n**What you get:**\n• One enthusiastic high five\n• Delivered with moderate enthusiasm\n• May or may not be left hanging\n\n**Redemption process:**\n1. Ask nicely\n2. Wait for me to feel like it\n3. Hope I'm in a good mood\n4. Cross your fingers\n\n**Expiry:**\nWhenever I say so\n\n**Transferable:**\nAbsolutely not\n\nYou're welcome for this generous gift 🙄"
        },
        {
            title: "My Presence",
            description: "The greatest gift of all. You're welcome.",
            icon: <Gift size={24} />,
            action: "You're Lucky",
            detailContent: "🎁 **The Ultimate Gift: ME**\n\nLet's be honest, what could be better than having me around?\n\n**What this includes:**\n• My sparkling personality\n• Witty commentary on your life choices\n• Unsolicited advice you didn't ask for\n• Someone to blame when things go wrong\n• Free entertainment (mostly at your expense)\n• A built-in best friend/worst enemy\n\n**Benefits:**\n• Never a dull moment\n• Always someone to annoy you\n• Guaranteed eye rolls\n• Unlimited roasting sessions\n\n**Price:**\nPriceless (and you're stuck with me anyway)\n\nHappy Birthday, you lucky person! 😏"
        },
        {
            title: "A Compliment",
            description: "Valid for one (1) genuine compliment. Use wisely.",
            icon: <Gift size={24} />,
            action: "View Details",
            detailContent: "💝 **Genuine Compliment Voucher**\n\nThis rare and valuable coupon entitles you to ONE (1) sincere, heartfelt compliment.\n\n**Redemption instructions:**\n• Present this coupon when you need a confidence boost\n• I will provide one genuine, non-sarcastic compliment\n• It will be thoughtful and meaningful\n• No eye-rolling guaranteed (for once)\n\n**Example compliments you might receive:**\n• \"You're actually pretty smart... sometimes\"\n• \"That outfit looks good on you\"\n• \"You're not as annoying as usual today\"\n• \"I'm proud of you\" (yes, really!)\n\n**Important notes:**\n• Use wisely - only valid ONCE\n• Cannot be combined with roasts\n• Sincerity guaranteed\n\nCherish this moment 🌟"
        },
        {
            title: "Silence",
            description: "I'll be quiet for 5 whole minutes. Priceless.",
            icon: <Gift size={24} />,
            action: "View Details",
            detailContent: "🤫 **5 Minutes of Blessed Silence**\n\nThe most valuable gift of all - peace and quiet!\n\n**What you're getting:**\n• FIVE (5) full minutes of complete silence\n• No commentary\n• No unsolicited opinions\n• No interruptions\n• No \"helpful\" suggestions\n• Pure, blissful quiet\n\n**How to redeem:**\n1. Give me 10 minutes advance notice\n2. I'll set a timer for exactly 5 minutes\n3. Enjoy the rarest gift known to siblings\n4. Timer beeps = back to normal chaos\n\n**Warning:**\nMay cause you to miss my voice\n\n**Side effects:**\nTemporary peace, possible boredom\n\nEnjoy it while it lasts! ⏰"
        }
    ];

    const gifts = mode === "sibling" ? siblingGifts : normalGifts;

    return (
        <section className={`py-20 px-6 transition-colors duration-500 ${mode === "sibling" ? "bg-gradient-to-br from-teal-50 via-purple-50 to-orange-50" : "bg-white"
            }`}>
            <div className="container mx-auto max-w-4xl">
                <motion.h2
                    className={`text-3xl md:text-4xl font-serif font-bold text-center mb-12 ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                        }`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    {mode === "sibling" ? "Don't Expect Much" : "A Little Something"}
                </motion.h2>

                <div className={`grid gap-6 ${mode === "sibling" ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
                    {gifts.map((gift, index) => (
                        <GiftCard
                            key={index}
                            gift={gift}
                            mode={mode}
                            onClick={() => setSelectedGift(gift)}
                        />
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedGift && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                        onClick={() => setSelectedGift(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className={`bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative ${mode === "sibling" ? "border-4 border-[#C084FC]" : "border-4 border-primary"
                                }`}
                        >
                            <button
                                onClick={() => setSelectedGift(null)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X size={24} />
                            </button>

                            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${mode === "sibling" ? "bg-[#63E2C6]/20 text-[#63E2C6]" : "bg-primary/20 text-primary"
                                }`}>
                                {selectedGift.icon}
                            </div>

                            <h3 className={`text-2xl font-bold text-center mb-6 ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                                }`}>
                                {selectedGift.title}
                            </h3>

                            <div className="prose prose-sm max-w-none text-gray-700">
                                {selectedGift.detailContent.split('\n').map((line, i) => {
                                    // Bold headers (text between **)
                                    if (line.includes('**')) {
                                        const parts = line.split('**');
                                        return (
                                            <h4 key={i} className="font-bold text-lg mt-4 mb-2 text-gray-800">
                                                {parts.filter((_, idx) => idx % 2 === 1).join('')}
                                            </h4>
                                        );
                                    }
                                    // Bullet points
                                    else if (line.startsWith('•')) {
                                        return <li key={i} className="ml-4 mb-1">{line.substring(1).trim()}</li>;
                                    }
                                    // Italic footer text (text between single *)
                                    else if (line.startsWith('*') && line.endsWith('*') && !line.includes('**')) {
                                        const cleanText = line.substring(1, line.length - 1).trim();
                                        return (
                                            <p key={i} className="italic text-center mt-6 text-gray-600">
                                                {cleanText}
                                            </p>
                                        );
                                    }
                                    // Regular text
                                    else if (line.trim()) {
                                        return <p key={i} className="mb-2">{line}</p>;
                                    }
                                    // Empty line
                                    return <div key={i} className="h-2" />;
                                })}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

function GiftCard({ gift, mode, onClick }: {
    gift: GiftItem;
    mode: string;
    onClick: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            onClick={onClick}
            className={`p-6 rounded-xl border shadow-sm hover:shadow-md transition-all flex flex-col h-full cursor-pointer ${mode === "sibling" ? "bg-white border-[#FF8E72]/30" : "bg-gray-50 border-gray-100"
                }`}
        >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${mode === "sibling" ? "bg-[#63E2C6]/20 text-[#63E2C6]" : "bg-primary/20 text-primary"
                }`}>
                {gift.icon}
            </div>
            <h3 className={`text-lg font-bold mb-2 text-center ${mode === "sibling" ? "text-[#1A2B55]" : "text-gray-800"
                }`}>{gift.title}</h3>
            <p className={`text-sm mb-6 text-center flex-grow ${mode === "sibling" ? "text-gray-700" : "text-gray-600"
                }`}>{gift.description}</p>
            <span className={`text-sm font-medium hover:underline text-center block ${mode === "sibling" ? "text-[#C084FC]" : "text-primary"
                }`}>
                {gift.action}
            </span>
        </motion.div>
    );
}
