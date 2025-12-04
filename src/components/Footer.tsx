"use client";

import content from "@/data/content.json";
import { Instagram, Mail, Heart } from "lucide-react";
import { useMode } from "@/context/ModeContext";

export function Footer() {
    const { mode } = useMode();

    return (
        <footer className="bg-white py-12 border-t border-gray-100">
            <div className="container mx-auto text-center">
                <div className="flex justify-center gap-6 mb-8">
                    <a href="#" className="p-3 bg-gray-50 rounded-full text-gray-600 hover:bg-primary hover:text-white transition-all">
                        <Instagram size={20} />
                    </a>
                    <a href="#" className="p-3 bg-gray-50 rounded-full text-gray-600 hover:bg-primary hover:text-white transition-all">
                        <Mail size={20} />
                    </a>
                </div>

                <p className="text-gray-600 font-serif italic mb-4">
                    {mode === "sibling" ? content.footer.text.sibling : content.footer.text.normal}
                </p>

                <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                    <span>{content.footer.copyright}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                        {mode === "sibling" ? (
                            <>Built reluctantly for Niyati</>
                        ) : (
                            <>Built with <Heart size={12} className="text-red-400 fill-red-400" /> for Niyati</>
                        )}
                    </span>
                </div>
            </div>
        </footer>
    );
}
