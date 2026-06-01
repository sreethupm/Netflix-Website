'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const panels = [
    { 
        genre: "Action", 
        mood: "Explosive blockbusters & adrenaline.", 
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop",
        bg: "bg-zinc-800" 
    },
    { 
        genre: "Sci-Fi", 
        mood: "Journey beyond the stars.", 
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
        bg: "bg-slate-900" 
    },
    { 
        genre: "Thriller", 
        mood: "Edge of your seat suspense.", 
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=600&auto=format&fit=crop",
        bg: "bg-neutral-900" 
    },
    { 
        genre: "Romance", 
        mood: "Stories that touch the heart.", 
        image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600&auto=format&fit=crop",
        bg: "bg-rose-950" 
    },
    { 
        genre: "Comedy", 
        mood: "Laugh out loud moments.", 
        image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=600&auto=format&fit=crop",
        bg: "bg-amber-950" 
    },
    { 
        genre: "Horror", 
        mood: "Don't turn off the lights.", 
        image: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=600&auto=format&fit=crop",
        bg: "bg-red-950" 
    },
    { 
        genre: "Anime", 
        mood: "Stunning worlds, epic battles.", 
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop",
        bg: "bg-indigo-950" 
    },
    { 
        genre: "Documentary", 
        mood: "Real life, stranger than fiction.", 
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop",
        bg: "bg-green-950" 
    },
]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
}

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
}

export default function HorizontalReel() {
    const scrollContainerRef = useRef<HTMLDivElement>(null)

    const handleScroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const { scrollLeft, clientWidth } = scrollContainerRef.current
            const scrollAmount = clientWidth * 0.75
            const targetScroll = direction === 'left' 
                ? scrollLeft - scrollAmount 
                : scrollLeft + scrollAmount

            scrollContainerRef.current.scrollTo({
                left: targetScroll,
                behavior: 'smooth'
            })
        }
    }

    return (
        <section className="py-24 bg-netflix-black relative overflow-hidden px-6 md:px-16 border-t border-white/5 group/section">
            {/* Background glowing red accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-netflix-red/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h2 className="text-5xl md:text-7xl font-bold uppercase text-white" style={{ fontFamily: 'var(--font-bebas)' }}>
                        A Universe of <span className="text-netflix-red">Stories</span>
                    </h2>
                    <p className="text-xl text-netflix-gray mt-4 max-w-2xl">
                        Swipe or scroll horizontally to explore our rich library of cinematic genres and moods.
                    </p>
                </motion.div>

                {/* Left Navigation Button */}
                <button
                    onClick={() => handleScroll('left')}
                    className="absolute left-[-20px] md:left-[-40px] top-[60%] -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/60 hover:bg-netflix-red text-white flex items-center justify-center border border-white/10 hover:border-netflix-red shadow-lg transition-all duration-300 opacity-0 group-hover/section:opacity-100 cursor-none hover:scale-110 active:scale-95 pointer-events-auto"
                    aria-label="Scroll Left"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Right Navigation Button */}
                <button
                    onClick={() => handleScroll('right')}
                    className="absolute right-[-20px] md:right-[-40px] top-[60%] -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-black/60 hover:bg-netflix-red text-white flex items-center justify-center border border-white/10 hover:border-netflix-red shadow-lg transition-all duration-300 opacity-0 group-hover/section:opacity-100 cursor-none hover:scale-110 active:scale-95 pointer-events-auto"
                    aria-label="Scroll Right"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>

                {/* Horizontal scroll track with CSS scroll-snap */}
                <motion.div 
                    ref={scrollContainerRef}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing"
                    style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: '#E50914 #141414'
                    }}
                >
                    {panels.map((panel, idx) => (
                        <motion.div
                            key={idx}
                            variants={cardVariants}
                            className={`relative flex-shrink-0 w-[85vw] md:w-[380px] h-[450px] ${panel.bg} rounded-xl overflow-hidden border border-white/5 flex flex-col justify-end p-8 group snap-center cursor-none`}
                            whileHover={{ y: -8, borderColor: 'rgba(229, 9, 20, 0.4)' }}
                        >
                            {/* Background Image */}
                            <div 
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 pointer-events-none"
                                style={{ backgroundImage: `url(${panel.image})` }}
                            />

                            {/* Vignette */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />

                            {/* Subtle background patterns */}
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_white_0%,_transparent_100%)] mix-blend-overlay group-hover:scale-125 transition-transform duration-1000 pointer-events-none" />

                            {/* Dynamic noise */}
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />

                            <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-6xl font-bold uppercase tracking-tight text-white mb-2 text-shadow-md" style={{ fontFamily: 'var(--font-bebas)' }}>
                                    {panel.genre}
                                </h3>
                                <p className="text-netflix-gray text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75 text-shadow-sm">
                                    {panel.mood}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
