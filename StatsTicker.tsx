'use client'

import { Globe, Users, Flame, MonitorPlay, Film, Award, PlayCircle, Tv2 } from 'lucide-react'
import { motion } from 'framer-motion'

const statsRow1 = [
    { icon: Globe, label: "190+ Countries" },
    { icon: Users, label: "270M+ Subscribers" },
    { icon: Flame, label: "700+ Original Series" },
    { icon: MonitorPlay, label: "15,000+ Titles" },
    { icon: Globe, label: "190+ Countries" },
    { icon: Users, label: "270M+ Subscribers" },
    { icon: Flame, label: "700+ Original Series" },
    { icon: MonitorPlay, label: "15,000+ Titles" },
]

const statsRow2 = [
    { icon: Film, label: "5,000+ Movies" },
    { icon: Award, label: "150+ Emmys" },
    { icon: PlayCircle, label: "Unlimited Streaming" },
    { icon: Tv2, label: "30+ Languages" },
    { icon: Film, label: "5,000+ Movies" },
    { icon: Award, label: "150+ Emmys" },
    { icon: PlayCircle, label: "Unlimited Streaming" },
    { icon: Tv2, label: "30+ Languages" },
]

export default function StatsTicker() {
    return (
        <section className="w-full bg-netflix-red py-8 overflow-hidden relative shadow-[0_0_50px_rgba(229,9,20,0.15)] z-20 flex flex-col gap-6">
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes tickerLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes tickerRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}} />

            {/* Red gradient fade masks on edges */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-netflix-red to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-netflix-red to-transparent z-10 pointer-events-none" />

            {/* Row 1 - scrolling left */}
            <div className="w-max flex flex-nowrap hover:pause-animation" style={{ animation: 'tickerLeft 30s linear infinite' }}>
                {statsRow1.map((stat, i) => {
                    const Icon = stat.icon
                    return (
                        <div
                            key={`r1-${i}`}
                            className="flex-shrink-0 flex items-center justify-center gap-4 text-white group cursor-none mx-8 md:mx-16 whitespace-nowrap"
                        >
                            <Icon className="w-6 h-6 md:w-8 md:h-8 opacity-80 group-hover:scale-125 transition-transform duration-300" />
                            <h3 className="text-xl md:text-3xl font-bold uppercase tracking-wider group-hover:scale-110 transition-transform duration-300" style={{ fontFamily: 'var(--font-bebas)' }}>
                                {stat.label}
                            </h3>
                        </div>
                    )
                })}
            </div>

            {/* Row 2 - scrolling right */}
            <div className="w-max flex flex-nowrap hover:pause-animation" style={{ animation: 'tickerRight 25s linear infinite' }}>
                {statsRow2.map((stat, i) => {
                    const Icon = stat.icon
                    return (
                        <div
                            key={`r2-${i}`}
                            className="flex-shrink-0 flex items-center justify-center gap-4 text-white/90 group cursor-none mx-6 md:mx-12 whitespace-nowrap"
                        >
                            <Icon className="w-5 h-5 md:w-6 md:h-6 opacity-80 group-hover:scale-125 transition-transform duration-300" />
                            <h3 className="text-lg md:text-2xl font-bold uppercase tracking-wider group-hover:scale-110 transition-transform duration-300" style={{ fontFamily: 'var(--font-bebas)' }}>
                                {stat.label}
                            </h3>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
