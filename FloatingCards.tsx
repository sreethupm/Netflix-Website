'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const cards = [
    { 
        label: "Date Night", 
        image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=600&auto=format&fit=crop", 
        bg: "bg-red-950" 
    },
    { 
        label: "Late Night Scares", 
        image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=600&auto=format&fit=crop", 
        bg: "bg-zinc-900" 
    },
    { 
        label: "Weekend Binge", 
        image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=600&auto=format&fit=crop", 
        bg: "bg-orange-950" 
    },
    { 
        label: "Family Time", 
        image: "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=600&auto=format&fit=crop", 
        bg: "bg-emerald-950" 
    },
    { 
        label: "Mind-Bending", 
        image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=600&auto=format&fit=crop", 
        bg: "bg-indigo-950" 
    },
    { 
        label: "Guilty Pleasures", 
        image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop", 
        bg: "bg-pink-950" 
    }
]

function TiltCard({ card }: { card: typeof cards[0] }) {
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect()

        // Normalize coordinates from -0.5 to 0.5
        const width = rect.width
        const height = rect.height
        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top

        const xPct = (mouseX / width) - 0.5
        const yPct = (mouseY / height) - 0.5

        x.set(xPct)
        y.set(yPct)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`relative h-64 md:h-80 w-full rounded-2xl cursor-none p-6 flex flex-col justify-end group overflow-hidden ${card.bg}`}
            whileHover={{ scale: 1.05, zIndex: 10 }}
        >
            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center rounded-2xl transition-transform duration-700 group-hover:scale-110 pointer-events-none"
                style={{ 
                    backgroundImage: `url(${card.image})`,
                    transform: 'translateZ(-10px)'
                }}
            />

            {/* Dark overlay vignette for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent rounded-2xl pointer-events-none" />

            {/* Glossy Red Inner Glow on Hover */}
            <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                    background: 'radial-gradient(circle at 50% 0%, rgba(229,9,20,0.4) 0%, transparent 70%)',
                    transform: 'translateZ(1px)' // Keeps it above bg but below text
                }}
            />

            {/* Floating Shadow beneath */}
            <div
                className="absolute -inset-4 rounded-[2rem] bg-black/50 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"
                style={{ transform: 'translateZ(-50px)' }}
            />

            {/* Subdued static pattern */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay rounded-2xl pointer-events-none" />

            {/* 3D Pop text */}
            <motion.div
                style={{ transform: 'translateZ(50px)' }}
                className="relative z-10"
            >
                <h3 className="text-3xl md:text-4xl font-bold uppercase tracking-wide text-white group-hover:text-netflix-red transition-colors duration-300" style={{ fontFamily: 'var(--font-bebas)' }}>
                    {card.label}
                </h3>
                <p className="text-white/60 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore curated collections
                </p>
            </motion.div>
        </motion.div>
    )
}

export default function FloatingCards() {
    return (
        <section className="py-32 px-4 bg-netflix-black relative z-10 perspective-1000">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tight text-white mb-4" style={{ fontFamily: 'var(--font-bebas)' }}>
                        Every Mood. <br /><span className="text-netflix-red">Every Moment.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
                    {cards.map((card, i) => (
                        <TiltCard key={i} card={card} />
                    ))}
                </div>
            </div>
        </section>
    )
}
