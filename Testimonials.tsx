'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const testimonials = [
    {
        id: 1,
        text: "Netflix has completely changed how our family watches movies. The selection is unbeatable.",
        author: "Sarah J.",
        region: "North America",
        rating: 5
    },
    {
        id: 2,
        text: "I love being able to download my favorite series and watch them on the train during my commute.",
        author: "Michael T.",
        region: "Europe",
        rating: 5
    },
    {
        id: 3,
        text: "The diverse range of international content is amazing. I discover new cultures every day.",
        author: "Aisha R.",
        region: "Asia",
        rating: 5
    }
]

export default function Testimonials() {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length)
        }, 4000)
        return () => clearInterval(timer)
    }, [])

    return (
        <section className="py-24 bg-netflix-black relative overflow-hidden flex flex-col lg:flex-row items-center justify-center gap-12 px-8 md:px-16" style={{ perspective: '1000px' }}>
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes spinGlobe {
                    0% { transform: rotateY(0deg) rotateX(15deg); }
                    100% { transform: rotateY(360deg) rotateX(15deg); }
                }
            `}} />

            {/* Background 3D CSS Globe representation */}
            <div className="absolute inset-0 z-0 opacity-30 pointer-events-none flex items-center justify-center mt-20 md:mt-0">
                <div
                    className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-white/10"
                    style={{
                        background: 'radial-gradient(circle at 30% 30%, rgba(229,9,20,0.1), rgba(0,0,0,0.8))',
                        boxShadow: 'inset -20px -20px 50px rgba(0,0,0,0.9), 0 0 100px rgba(229,9,20,0.1)',
                        transformStyle: 'preserve-3d',
                        animation: 'spinGlobe 40s linear infinite'
                    }}
                >
                    {/* Pulsing Dots with tooltips mapped globally */}
                    {[
                        { top: '20%', left: '20%', name: 'USA', subs: '80M+' },
                        { top: '60%', left: '30%', name: 'Brazil', subs: '15M+' },
                        { top: '15%', left: '50%', name: 'UK', subs: '17M+' },
                        { top: '50%', left: '70%', name: 'India', subs: '10M+' },
                        { top: '30%', left: '85%', name: 'Japan', subs: '7M+' },
                        { top: '55%', left: '55%', name: 'Nigeria', subs: '2M+' },
                        { top: '75%', left: '80%', name: 'Australia', subs: '6M+' },
                    ].map((loc, i) => (
                        <div
                            key={i}
                            className="absolute w-3 h-3 bg-netflix-red rounded-full group cursor-none pointer-events-auto"
                            style={{ top: loc.top, left: loc.left, transform: 'translateZ(250px)' }}
                        >
                            <div className="absolute inset-0 bg-netflix-red rounded-full animate-ping opacity-50" />
                            <div className="absolute hidden group-hover:flex -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-3 py-1 rounded whitespace-nowrap shadow-lg z-50">
                                {loc.name} • {loc.subs}
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45" />
                            </div>
                        </div>
                    ))}

                    {/* Lat/Lon grid lines for sphere effect */}
                    <div className="absolute inset-0 rounded-full border border-white/5" style={{ transform: 'rotateX(75deg)' }} />
                    <div className="absolute inset-0 rounded-full border border-white/5" style={{ transform: 'rotateX(-75deg)' }} />
                    <div className="absolute inset-0 rounded-full border border-white/5" style={{ transform: 'rotateY(45deg)' }} />
                    <div className="absolute inset-0 rounded-full border border-white/5" style={{ transform: 'rotateY(-45deg)' }} />
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full lg:w-1/2 relative z-10"
            >
                <h2 className="text-4xl md:text-6xl font-bold uppercase mb-4" style={{ fontFamily: 'var(--font-bebas)' }}>
                    Loved by <span className="text-netflix-red">Millions</span> Globally
                </h2>
                <p className="text-netflix-gray text-xl max-w-md">
                    Join our global community of entertainment lovers and start watching today.
                </p>
            </motion.div>

            <div className="w-full lg:w-1/2 relative z-10 h-[300px] flex items-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="glass-card p-10 rounded-2xl w-full max-w-lg mx-auto relative cursor-none"
                    >
                        <Quote className="absolute top-6 left-6 w-12 h-12 text-netflix-red/20 rotate-180" />

                        <div className="flex gap-1 mb-6 mt-2 relative z-10 pl-4">
                            {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-netflix-red text-netflix-red" />
                            ))}
                        </div>

                        <p className="text-xl md:text-2xl font-medium mb-8 relative z-10 pl-4 leading-relaxed">
                            "{testimonials[index].text}"
                        </p>

                        <div className="flex items-center gap-4 relative z-10 pl-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-netflix-red to-purple-900 border-2 border-white/20 shadow-lg" />
                            <div>
                                <h4 className="font-bold text-lg">{testimonials[index].author}</h4>
                                <p className="text-netflix-gray text-sm">{testimonials[index].region}</p>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    )
}
