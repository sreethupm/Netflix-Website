'use client'

import { motion } from 'framer-motion'

const features = [
    "Ad-free streaming",
    "Unlimited movies and TV shows",
    "Watch on multiple devices at same time",
    "Download and watch offline",
    "Exclusive original content",
    "Personalized recommendations",
    "Spatial Audio (Netflix exclusive)"
]

const competitors = ["Prime Video", "Disney+", "Hulu"]

const CheckMark = () => (
    <motion.svg
        viewBox="0 0 24 24"
        className="w-6 h-6 mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
    >
        <motion.path
            d="M5 13l4 4L19 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
                hidden: { pathLength: 0, opacity: 0 },
                visible: { pathLength: 1, opacity: 1, transition: { duration: 0.6, delay: 0.2 } }
            }}
        />
    </motion.svg>
)

const MinusMark = () => (
    <span className="text-zinc-600 block text-center font-bold text-2xl">-</span>
)

export default function ComparisonTable() {
    return (
        <section className="py-32 bg-netflix-black px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tight mb-4" style={{ fontFamily: 'var(--font-bebas)' }}>
                        Why <span className="text-netflix-red">Netflix</span> Wins
                    </h2>
                    <p className="text-netflix-gray text-xl max-w-2xl mx-auto">
                        See how the ultimate entertainment experience stacks up against the rest.
                    </p>
                </motion.div>

                <div className="overflow-x-auto pb-8">
                    <table className="w-full min-w-[800px] text-left border-collapse">
                        <thead>
                            <tr>
                                <th className="p-4 w-1/3"></th>
                                {/* Netflix Header */}
                                <th className="p-4 w-1/6 text-center">
                                    <div className="bg-netflix-red text-white py-3 px-2 rounded-t-xl text-2xl font-bold uppercase tracking-wider relative overflow-hidden shadow-[0_-10px_30px_rgba(229,9,20,0.4)]" style={{ fontFamily: 'var(--font-bebas)' }}>
                                        {/* Scan-line shimmer effect */}
                                        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/40 to-white/0 animate-[scan_2s_ease-in-out_infinite]" />
                                        Netflix
                                    </div>
                                </th>
                                {/* Competitors */}
                                {competitors.map(c => (
                                    <th key={c} className="p-4 w-1/6 text-center text-netflix-gray font-normal text-lg">{c}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <style dangerouslySetInnerHTML={{
                                __html: `
                @keyframes scan {
                  0% { transform: translateY(-100%); opacity: 0; }
                  50% { opacity: 1; }
                  100% { transform: translateY(100%); opacity: 0; }
                }
              `}} />
                            {features.map((feature, i) => (
                                <motion.tr
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                                >
                                    <td className="p-6 text-lg font-medium text-white/90">{feature}</td>

                                    {/* Netflix Column (Highlighted) */}
                                    <td className="p-4 text-center text-netflix-red bg-netflix-red/10 border-x border-netflix-red/20 shadow-[inset_0_0_20px_rgba(229,9,20,0.1)] relative">
                                        <CheckMark />
                                    </td>

                                    {/* Competitor Columns (Randomized for effect) */}
                                    <td className="p-4 text-center text-white/40">
                                        {i % 2 === 0 || i === 1 ? <CheckMark /> : <MinusMark />}
                                    </td>
                                    <td className="p-4 text-center text-white/40">
                                        {i === 1 || i === 3 ? <CheckMark /> : <MinusMark />}
                                    </td>
                                    <td className="p-4 text-center text-white/40">
                                        {i % 3 === 0 ? <CheckMark /> : <MinusMark />}
                                    </td>
                                </motion.tr>
                            ))}
                            {/* Bottom rounded cap for Netflix column */}
                            <tr>
                                <td></td>
                                <td className="h-6 bg-netflix-red/10 border-b border-x border-netflix-red/20 rounded-b-xl shadow-[inset_0_-10px_20px_rgba(229,9,20,0.1)]"></td>
                                <td></td><td></td><td></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}
