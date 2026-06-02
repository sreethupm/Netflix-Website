'use client'

import { motion } from 'framer-motion'

export default function Loader() {
    return (
        <motion.div
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-netflix-black overflow-hidden"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
        >
            {/* Red Radial Burst background effect */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 3, opacity: [0, 0.4, 0] }}
                transition={{ duration: 2.5, ease: "easeOut", delay: 0.4 }}
                className="absolute inset-0 bg-[radial-gradient(circle,_rgba(229,9,20,0.6)_0%,_transparent_70%)] rounded-full mix-blend-screen pointer-events-none"
                style={{ width: '100vw', height: '100vw', margin: 'auto' }}
            />

            {/* Netflix Hyper-Realistic 3D Ribbon N SVG */}
            <svg
                viewBox="0 0 100 120"
                className="w-36 h-44 relative z-10 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            >
                <defs>
                    {/* Left Stem Ribbon Texture with deep vertical folding shadows */}
                    <linearGradient id="left-gradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#8a060c" />
                        <stop offset="25%" stopColor="#b30c14" />
                        <stop offset="50%" stopColor="#e50914" />
                        <stop offset="75%" stopColor="#a30810" />
                        <stop offset="100%" stopColor="#590306" />
                    </linearGradient>

                    {/* Right Stem Ribbon Texture with strong overlapping shadow on the left edge */}
                    <linearGradient id="right-gradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#1f0102" />
                        <stop offset="20%" stopColor="#590306" />
                        <stop offset="50%" stopColor="#ab0710" />
                        <stop offset="80%" stopColor="#e50914" />
                        <stop offset="100%" stopColor="#8a060c" />
                    </linearGradient>

                    {/* Diagonal Ribbon Texture with bright glowing red vertical reflection */}
                    <linearGradient id="diagonal-gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#ff1e27" />
                        <stop offset="40%" stopColor="#e50914" />
                        <stop offset="70%" stopColor="#b30c14" />
                        <stop offset="100%" stopColor="#700408" />
                    </linearGradient>

                    {/* Diagonal Drop Shadow for depth over left and right stems */}
                    <filter id="ribbon-shadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="-4" dy="0" stdDeviation="4" floodColor="#000000" floodOpacity="0.8" />
                    </filter>

                    {/* Left Mask - draws vertical left line bottom-to-top */}
                    <mask id="left-mask">
                        <motion.path
                            d="M29 125 V-10"
                            stroke="white"
                            strokeWidth="24"
                            strokeLinecap="square"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.9, ease: "easeInOut" }}
                        />
                    </mask>

                    {/* Diagonal Mask - draws top-left to bottom-right */}
                    <mask id="diagonal-mask">
                        <motion.path
                            d="M29 -10 L71 130"
                            stroke="white"
                            strokeWidth="26"
                            strokeLinecap="square"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.0, delay: 0.6, ease: "easeInOut" }}
                        />
                    </mask>

                    {/* Right Mask - draws vertical right line bottom-to-top */}
                    <mask id="right-mask">
                        <motion.path
                            d="M71 125 V-10"
                            stroke="white"
                            strokeWidth="24"
                            strokeLinecap="square"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.9, delay: 1.2, ease: "easeInOut" }}
                        />
                    </mask>
                </defs>

                {/* Left Vertical Ribbon */}
                <path
                    d="M20 0 L38 0 L38 115 C29 118 20 118 20 115 Z"
                    fill="url(#left-gradient)"
                    mask="url(#left-mask)"
                />

                {/* Right Vertical Ribbon */}
                <path
                    d="M62 0 L80 0 L80 115 C71 118 62 118 62 115 Z"
                    fill="url(#right-gradient)"
                    mask="url(#right-mask)"
                />

                {/* Middle Diagonal Ribbon */}
                <path
                    d="M20 0 L38 0 L80 115 C71 118 62 118 62 115 Z"
                    fill="url(#diagonal-gradient)"
                    filter="url(#ribbon-shadow)"
                    mask="url(#diagonal-mask)"
                />
            </svg>
        </motion.div>
    )
}
