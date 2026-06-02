'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

// Custom Typewriter Hook
const useTypewriter = (text: string, speed: number = 100) => {
    const [displayedText, setDisplayedText] = useState('')
    useEffect(() => {
        let index = 0
        setDisplayedText('')
        const interval = setInterval(() => {
            if (index < text.length) {
                setDisplayedText(text.slice(0, index + 1))
                index++
            } else {
                clearInterval(interval)
            }
        }, speed)
        return () => clearInterval(interval)
    }, [text, speed])
    return displayedText
}

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    })

    // Parallax effects
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '150%'])
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

    const typewrittenText = useTypewriter("Unlimited Stories.", 80)
    const typewrittenText2 = useTypewriter("One Click Away.", 80)

    // Floating Particles
    const [particles, setParticles] = useState<{ left: string, duration: string, delay: string, size: string, color: string }[]>([])
    useEffect(() => {
        setParticles(Array.from({ length: 30 }).map(() => ({
            left: Math.random() * 100 + '%',
            duration: 10 + Math.random() * 15 + 's',
            delay: Math.random() * 5 + 's',
            size: Math.random() * 4 + 2 + 'px',
            color: Math.random() > 0.3 ? '#E50914' : '#FFFFFF' // 70% red, 30% white
        })))
    }, [])

    const handleGetStarted = () => {
        const element = document.getElementById('plans')
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section
            ref={containerRef}
            className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-netflix-black"
        >
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes floatUp {
          0% { transform: translateY(110vh) scale(1); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-10vh) scale(0.5); opacity: 0; }
        }
      `}} />

            {/* Background with parallax */}
            <motion.div
                className="absolute inset-0 z-0 h-[120%]"
                style={{ y: bgY }}
            >
                <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?random=1')] bg-cover bg-center brightness-50 contrast-125 hue-rotate-15 mix-blend-luminosity" />
                {/* Red color grading overlay */}
                <div className="absolute inset-0 bg-red-900/40 mix-blend-multiply" />
                {/* Central red radial glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(229,9,20,0.3)_0%,_rgba(20,20,20,1)_80%)]" />
            </motion.div>

            {/* Particle System */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {particles.map((p, i) => (
                    <div
                        key={i}
                        className="absolute bottom-0 rounded-full blur-[1px]"
                        style={{
                            left: p.left,
                            width: p.size,
                            height: p.size,
                            backgroundColor: p.color,
                            animation: `floatUp ${p.duration} linear infinite ${p.delay}`
                        }}
                    />
                ))}
            </div>

            {/* Content */}
            <motion.div
                className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-20 cursor-none"
                style={{ y: textY, opacity }}
            >
                {/* Logo Entrance */}
                <motion.h1
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="text-netflix-red mb-4 filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)] cursor-none flex justify-center items-center w-[280px] sm:w-[450px] md:w-[600px] lg:w-[750px] xl:w-[850px] aspect-[1024/276.742] mx-auto select-none"
                >
                    <svg
                        viewBox="0 0 1024 276.742"
                        className="w-full h-full fill-current"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M140.803 258.904c-15.404 2.705-31.079 3.516-47.294 5.676l-49.458-144.856v151.073c-15.404 1.621-29.457 3.783-44.051 5.945v-276.742h41.08l56.212 157.021v-157.021h43.511v258.904zm85.131-157.558c16.757 0 42.431-.811 57.835-.811v43.24c-19.189 0-41.619 0-57.835.811v64.322c25.405-1.621 50.809-3.785 76.482-4.596v41.617l-119.724 9.461v-255.39h119.724v43.241h-76.482v58.105zm237.284-58.104h-44.862v198.908c-14.594 0-29.188 0-43.239.539v-199.447h-44.862v-43.242h132.965l-.002 43.242zm70.266 55.132h59.187v43.24h-59.187v98.104h-42.433v-239.718h120.808v43.241h-78.375v55.133zm148.641 103.507c24.594.539 49.456 2.434 73.51 3.783v42.701c-38.646-2.434-77.293-4.863-116.75-5.676v-242.689h43.24v201.881zm109.994 49.457c13.783.812 28.377 1.623 42.43 3.242v-254.58h-42.43v251.338zm231.881-251.338l-54.863 131.615 54.863 145.127c-16.217-2.162-32.432-5.135-48.648-7.838l-31.078-79.994-31.617 73.51c-15.678-2.705-30.812-3.516-46.484-5.678l55.672-126.75-50.269-129.992h46.482l28.377 72.699 30.27-72.699h47.295z" />
                    </svg>
                </motion.h1>

                <motion.h2
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-3xl md:text-6xl font-bold mb-6 !leading-tight text-shadow-md min-h-[110px] md:min-h-[160px]"
                >
                    {typewrittenText} <br />
                    <span className="text-netflix-gray">{typewrittenText2 || '...'}</span>
                </motion.h2>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="text-lg md:text-xl text-white/80 max-w-2xl mt-8 md:mt-12 mb-10 text-shadow-sm"
                >
                    Founded in 1997, Netflix has revolutionized entertainment. Now serving over 270 million subscribers across 190+ countries with exclusive originals and timeless classics.
                </motion.p>

                <motion.button
                    onClick={handleGetStarted}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative group bg-netflix-red text-white px-8 py-4 rounded-md text-xl md:text-2xl font-bold flex items-center gap-2 overflow-hidden hover:shadow-[0_0_30px_rgba(229,9,20,0.6)] transition-shadow cursor-none"
                >
                    {/* Glow Pulse Animation directly in button */}
                    <div className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />

                    <span className="relative z-10 flex items-center gap-2">
                        Get Started
                        <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </span>
                </motion.button>
            </motion.div>

            {/* Bottom Gradient for smooth transition */}
            <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-netflix-black to-transparent z-10 pointer-events-none" />
        </section>
    )
}
