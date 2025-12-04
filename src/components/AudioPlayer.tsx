"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Music, Pause, Play } from "lucide-react";

export function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    // In a real app, you would use a real audio file path
    // const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        // if (audioRef.current) {
        //   if (isPlaying) audioRef.current.pause();
        //   else audioRef.current.play();
        // }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* <audio ref={audioRef} src="/music/birthday-song.mp3" loop /> */}

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                className={`p-4 rounded-full shadow-lg flex items-center justify-center transition-colors ${isPlaying ? "bg-primary text-white animate-pulse-slow" : "bg-white text-gray-800"
                    }`}
            >
                {isPlaying ? <Pause size={24} /> : <Music size={24} />}
            </motion.button>

            {isPlaying && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full right-0 mb-4 bg-white p-3 rounded-xl shadow-xl w-48"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Music size={16} className="text-gray-400" />
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-gray-800 truncate">Birthday Playlist</p>
                            <p className="text-xs text-gray-500 truncate">Various Artists</p>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
