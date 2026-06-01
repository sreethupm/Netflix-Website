'use client'

import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Tv, Download, Ban, CalendarX2 } from 'lucide-react'

const features = [
    {
        icon: Tv,
        title: "Watch Anywhere",
        desc: "Stream on your phone, tablet, laptop, and TV without paying more.",
        fact: "Netflix accounts for over 15% of the world's downstream internet traffic!"
    },
    {
        icon: Download,
        title: "Download & Go",
        desc: "Save your favorites easily and always have something to watch.",
        fact: "The first ever Netflix original series was House of Cards in 2013."
    },
    {
        icon: Ban,
        title: "No Ads",
        desc: "Enjoy uninterrupted viewing on any of our premium plans.",
        fact: "Netflix was originally called 'Kibble' during its beta testing phase."
    },
    {
        icon: CalendarX2,
        title: "Cancel Anytime",
        desc: "No annoying contracts and no commitments. Cancel online anytime.",
        fact: "Blockbuster passed on buying Netflix for $50 million in 2000."
    }
]

const containerVars = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
}

const itemVars = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
}

function MagneticCard({ feature }: { feature: typeof features[0] }) {
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const springConfig = { damping: 15, stiffness: 150, mass: 0.5 }
    const springX = useSpring(x, springConfig)
    const springY = useSpring(y, springConfig)

    const [isFlipped, setIsFlipped] = useState(false)

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const mouseX = e.clientX - rect.left - rect.width / 2
        const mouseY = e.clientY - rect.top - rect.height / 2
        // Magnetic pull effect
        x.set(mouseX * 0.15)
        y.set(mouseY * 0.15)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
        setIsFlipped(false)
    }

    const Icon = feature.icon

    return (
        <motion.div
            variants={itemVars}
            style={{ x: springX, y: springY, perspective: 1000 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => setIsFlipped(true)}
            className="relative w-full h-72 cursor-none z-10"
        >
            <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 100, damping: 20 }}
                className="w-full h-full relative"
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Front Face */}
                <div
                    className="absolute inset-0 glass-card p-8 rounded-2xl flex flex-col justify-between group overflow-hidden bg-zinc-900 border border-white/10 shadow-lg"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-netflix-red/0 via-netflix-red/0 to-netflix-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                        <p className="text-netflix-gray leading-relaxed text-sm">
                            {feature.desc}
                        </p>
                    </div>

                    <Icon className="w-12 h-12 text-netflix-red self-end relative z-10" />
                </div>

                {/* Back Face */}
                <div
                    className="absolute inset-0 rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-netflix-red to-red-900 border border-white/20 shadow-[0_0_30px_rgba(229,9,20,0.4)]"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                    <h4 className="text-2xl mb-4" style={{ fontFamily: 'var(--font-bebas)' }}>Did you know?</h4>
                    <p className="text-white font-medium text-lg leading-snug">
                        "{feature.fact}"
                    </p>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default function FeatureCards() {
    return (
        <section className="py-24 px-4 bg-netflix-black relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-netflix-red/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold uppercase tracking-tight text-white mb-4" style={{ fontFamily: 'var(--font-bebas)' }}>
                        More Reasons to <span className="text-netflix-red">Join</span>
                    </h2>
                    <p className="text-xl text-netflix-gray max-w-2xl">
                        Everything you need for the ultimate entertainment experience.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVars}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {features.map((feature, idx) => (
                        <MagneticCard key={idx} feature={feature} />
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
