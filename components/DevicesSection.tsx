'use client'

import { motion } from 'framer-motion'
import { Tv, Smartphone, Laptop, Tablet } from 'lucide-react'

const devices = [
    { icon: Tv, label: 'TV' },
    { icon: Laptop, label: 'Laptop' },
    { icon: Tablet, label: 'Tablet' },
    { icon: Smartphone, label: 'Mobile' }
]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.3 }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, bounce: 0.5 } }
}

export default function DevicesSection() {
    return (
        <section className="py-32 bg-netflix-black relative overflow-hidden flex flex-col items-center justify-center text-center px-4">
            {/* Subtle red diagonal stripe pattern background */}
            <div
                className="absolute inset-0 z-0 opacity-10"
                style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, #141414 25%, transparent 25%, transparent 75%, #E50914 75%, #E50914), repeating-linear-gradient(45deg, #E50914 25%, #141414 25%, #141414 75%, transparent 75%, transparent)',
                    backgroundPosition: '0 0, 10px 10px',
                    backgroundSize: '40px 40px'
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-netflix-black via-transparent to-netflix-black z-10" />

            <motion.div
                className="relative z-20 max-w-4xl w-full"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-widest text-shadow-md mb-6" style={{ fontFamily: 'var(--font-bebas)' }}>
                    Watch On Any Device
                </h2>
                <p className="text-xl md:text-2xl text-netflix-gray mb-16 max-w-2xl mx-auto">
                    Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV without paying more.
                </p>

                <motion.div
                    className="flex flex-wrap justify-center gap-12 md:gap-24"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {devices.map((Device, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className="flex flex-col items-center group cursor-none"
                        >
                            <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:border-netflix-red group-hover:shadow-[0_0_30px_rgba(229,9,20,0.3)] relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-netflix-red/0 to-netflix-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <Device.icon className="w-12 h-12 md:w-16 md:h-16 text-white group-hover:text-netflix-red group-hover:scale-110 transition-all duration-300 relative z-10" />
                            </div>
                            <span className="text-lg font-bold text-netflix-gray group-hover:text-white transition-colors duration-300">
                                {Device.label}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}
