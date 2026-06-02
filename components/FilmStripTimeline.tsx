'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const milestones = [
    { year: "1997", desc: "Founded as DVD rental by mail." },
    { year: "2007", desc: "Streaming service launched." },
    { year: "2013", desc: "House of Cards (First Original)." },
    { year: "2016", desc: "Went global (190+ countries)." },
    { year: "2023", desc: "Surpassed 260M+ subscribers." }
]

export default function FilmStripTimeline() {
    const containerRef = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    // Red progress line
    const scaleX = useTransform(scrollYProgress, [0, 0.8], [0, 1])

    return (
        <section ref={containerRef} className="py-32 bg-[#0a0a0a] relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 mb-20 text-center">
                <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tight text-white" style={{ fontFamily: 'var(--font-bebas)' }}>
                    The <span className="text-netflix-red">Story</span> So Far
                </h2>
            </div>

            {/* The Filmstrip Container */}
            <div className="relative w-full max-w-7xl mx-auto px-4">

                {/* Red Progress Line */}
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 hidden md:block" />
                <motion.div
                    className="absolute top-1/2 left-0 right-0 h-1 bg-netflix-red -translate-y-1/2 origin-left hidden md:block shadow-[0_0_15px_rgba(229,9,20,0.8)]"
                    style={{ scaleX }}
                />

                <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4 relative z-10">
                    {milestones.map((ms, i) => (
                        <motion.div
                            key={i}
                            initial={{ rotateY: 90, opacity: 0 }}
                            whileInView={{ rotateY: 0, opacity: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: i * 0.2, type: 'spring', damping: 15 }}
                            className="relative flex-1"
                        >
                            <div
                                className="relative bg-zinc-900 border border-white/10 rounded overflow-hidden aspect-[4/3] flex flex-col items-center justify-center p-6 text-center shadow-xl group cursor-none"
                                style={{
                                    backgroundImage: `linear-gradient(to right, transparent 50%, rgba(229,9,20,0.05) 100%)`,
                                    boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8)'
                                }}
                            >
                                {/* Sprocket Holes Top */}
                                <div className="absolute top-2 left-0 right-0 flex justify-between px-2 opacity-30">
                                    {Array.from({ length: 6 }).map((_, j) => <div key={`t-${j}`} className="w-3 h-2 rounded-[1px] bg-black" />)}
                                </div>

                                {/* Sprocket Holes Bottom */}
                                <div className="absolute bottom-2 left-0 right-0 flex justify-between px-2 opacity-30">
                                    {Array.from({ length: 6 }).map((_, j) => <div key={`b-${j}`} className="w-3 h-2 rounded-[1px] bg-black" />)}
                                </div>

                                {/* Sepia tone overlay */}
                                <div className="absolute inset-0 bg-[#3a2000] mix-blend-color opacity-20 pointer-events-none" />

                                <h3 className="text-4xl md:text-5xl font-bold text-netflix-red mb-4 group-hover:scale-110 transition-transform duration-500" style={{ fontFamily: 'var(--font-bebas)' }}>
                                    {ms.year}
                                </h3>
                                <p className="text-white/80 text-sm md:text-base font-medium relative z-10">
                                    {ms.desc}
                                </p>
                            </div>

                            {/* Connector dot for the line */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-black border-2 border-netflix-red hidden md:block" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
