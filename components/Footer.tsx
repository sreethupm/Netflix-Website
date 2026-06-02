'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useState, useEffect } from 'react'

const footerLinks = [
    "FAQ", "Help Center", "Account", "Media Center",
    "Investor Relations", "Jobs", "Ways to Watch", "Terms of Use",
    "Privacy", "Cookie Preferences", "Corporate Information", "Contact Us",
    "Speed Test", "Legal Notices", "Only on Netflix"
]

export default function Footer() {
    const [showScrollTop, setShowScrollTop] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className="bg-netflix-black pt-20 pb-20 px-8 md:px-16 border-t border-white/10 relative z-20">
            <div className="max-w-6xl mx-auto">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-netflix-gray mb-8"
                >
                    Questions? Call <a href="#" className="hover:underline cursor-none">1-800-012-3456</a>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
                >
                    {footerLinks.map((link, i) => (
                        <motion.a
                            key={i}
                            href="#"
                            className="text-sm text-netflix-gray hover:underline cursor-none"
                            whileHover={{ x: 5, color: '#ffffff' }}
                        >
                            {link}
                        </motion.a>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                >
                    <div className="relative inline-block group cursor-none">
                        <select className="bg-zinc-900 text-white border border-white/20 rounded py-2 px-8 appearance-none focus:outline-none focus:ring-2 focus:ring-netflix-red/50 cursor-none">
                            <option>English</option>
                            <option>Español</option>
                        </select>
                        <div className="absolute inset-y-0 left-0 flex items-center px-2 pointer-events-none">
                            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm7.931 9h-2.764a14.67 14.67 0 0 0-1.792-6.243A8.013 8.013 0 0 1 19.931 11zM12.53 4.027c1.035 1.364 2.427 3.78 2.627 6.973H9.03c.2-3.193 1.592-5.609 2.627-6.973.282-.376.592.002.873 0zm-7.661 6.973h2.764a14.67 14.67 0 0 0 1.792-6.243A8.013 8.013 0 0 1 4.069 11zm-1.127 2h2.764a14.67 14.67 0 0 0 1.792 6.243A8.013 8.013 0 0 1 3.869 13zm7.661 6.973c-.282.376-.592-.002-.873 0-1.035-1.364-2.427-3.78-2.627-6.973h6.128c-.2 3.193-1.592 5.609-2.628 6.973zm4.076-6.973h2.764a8.013 8.013 0 0 1-5.457 6.243 14.67 14.67 0 0 0 1.792-6.243zM15 12h-6v-2h6v2z" /></svg>
                        </div>
                        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                            <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="m11.998 17 7-8h-14z" /></svg>
                        </div>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-1">
                        <h1 className="text-3xl font-bold text-netflix-red uppercase tracking-tighter" style={{ fontFamily: 'var(--font-bebas)' }}>NETFLIX</h1>
                        <p className="text-netflix-gray text-xs">Netflix Showcase Experience</p>
                    </div>
                </motion.div>

                {/* Elegant Copyright and Trademark Disclaimer */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-netflix-gray/50"
                >
                    <p>© {new Date().getFullYear()} Netflix Showcase. This is an unofficial, premium conceptual website demonstrating high-fidelity designs. Netflix and its logo are registered trademarks of Netflix, Inc.</p>
                    <p className="flex gap-6 shrink-0">
                        <a href="#" className="hover:text-white transition-colors cursor-none">Privacy Statement</a>
                        <a href="#" className="hover:text-white transition-colors cursor-none">Terms of Use</a>
                        <a href="#" className="hover:text-white transition-colors cursor-none">Ad Choices</a>
                    </p>
                </motion.div>
            </div>

            {/* Back to top button */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: 20 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={scrollToTop}
                        className="fixed bottom-8 right-8 w-12 h-12 bg-netflix-red rounded-full flex items-center justify-center text-white z-50 cursor-none shadow-[0_0_20px_rgba(229,9,20,0.6)] group"
                    >
                        <div className="absolute inset-0 rounded-full border border-netflix-red animate-ping opacity-50" />
                        <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
                    </motion.button>
                )}
            </AnimatePresence>
        </footer>
    )
}
