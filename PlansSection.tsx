'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Sparkles } from 'lucide-react'

const plans = [
    {
        name: "Mobile",
        price: "$6.99",
        quality: "Good",
        resolution: "480p",
        devices: "Mobile phone, tablet",
        screens: "1 screen at a time",
        downloads: "1 device for offline downloads",
        extra: "Great for single viewers on phones and tablets.",
        popular: false
    },
    {
        name: "Standard",
        price: "$15.49",
        quality: "Great",
        resolution: "1080p (Full HD)",
        devices: "Phone, Tablet, Computer, TV",
        screens: "2 screens at a time",
        downloads: "2 devices for offline downloads",
        extra: "Perfect for couples or small families. Full HD clarity.",
        popular: true
    },
    {
        name: "Premium",
        price: "$22.99",
        quality: "Best",
        resolution: "4K + HDR (Ultra HD)",
        devices: "Phone, Tablet, Computer, TV",
        screens: "4 screens at a time",
        downloads: "6 devices for offline downloads",
        extra: "Our ultimate viewing experience. Spatial audio & Dolby Vision.",
        popular: false
    }
]

export default function PlansSection() {
    const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null)

    return (
        <section 
            id="plans" 
            className={`py-24 bg-netflix-black px-4 relative transition-all duration-300 ${selectedPlan ? 'z-[160]' : 'z-20'}`}
        >
            <div className="max-w-6xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-6xl font-bold uppercase tracking-tight mb-4"
                    style={{ fontFamily: 'var(--font-bebas)' }}
                >
                    Choose Your Plan
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-netflix-gray text-xl mb-16"
                >
                    No commitments, cancel anytime.
                </motion.p>

                <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-stretch justify-center">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: i * 0.2, type: 'spring', stiffness: 100 }}
                            whileHover={{ y: -15 }}
                            className={`relative flex-1 w-full max-w-sm rounded-2xl p-8 cursor-none text-left transition-colors duration-300 ${plan.popular
                                    ? 'bg-gradient-to-b from-netflix-red/20 to-netflix-black border-2 border-netflix-red shadow-[0_0_30px_rgba(229,9,20,0.2)]'
                                    : 'bg-zinc-900 border border-white/10 hover:border-netflix-red/50 hover:bg-zinc-800'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-netflix-red text-white text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wider animate-bounce shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                            <div className="text-4xl font-bold mb-6 text-netflix-red">
                                {plan.price}<span className="text-lg text-netflix-gray font-normal">/mo</span>
                            </div>

                            <div className="space-y-6 mb-8">
                                <div>
                                    <p className="text-sm text-netflix-gray mb-1">Video Quality</p>
                                    <p className="font-bold flex items-center gap-2">
                                        <Check className="w-5 h-5 text-netflix-red" /> {plan.quality}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-netflix-gray mb-1">Resolution</p>
                                    <p className="font-bold flex items-center gap-2">
                                        <Check className="w-5 h-5 text-netflix-red" /> {plan.resolution}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-netflix-gray mb-1">Supported Devices</p>
                                    <p className="font-bold flex items-center gap-2 text-sm leading-tight">
                                        <Check className="w-5 h-5 text-netflix-red shrink-0" /> {plan.devices}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setSelectedPlan(plan)}
                                className={`w-full py-4 rounded-md font-bold text-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-none ${plan.popular
                                        ? 'bg-netflix-red text-white hover:bg-red-700 hover:shadow-[0_0_20px_rgba(229,9,20,0.5)]'
                                        : 'bg-white/10 text-white hover:bg-white hover:text-black'
                                    }`}
                            >
                                Choose {plan.name}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Selection details modal overlay */}
            <AnimatePresence>
                {selectedPlan && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-[150] flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 30, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 30, opacity: 0 }}
                            className="bg-zinc-900 border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative p-8 flex flex-col gap-6"
                        >
                            {/* Close button */}
                            <button
                                onClick={() => setSelectedPlan(null)}
                                className="absolute top-6 right-6 text-netflix-gray hover:text-white transition-colors cursor-none p-2 hover:bg-white/5 rounded-full"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-netflix-red/10 border border-netflix-red/30 flex items-center justify-center text-netflix-red">
                                    <Sparkles className="w-5 h-5 animate-pulse" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold uppercase tracking-wider" style={{ fontFamily: 'var(--font-bebas)' }}>
                                        Plan Details
                                    </h3>
                                    <p className="text-netflix-gray text-sm">Full breakdown of plan features</p>
                                </div>
                            </div>

                            {/* Detailed features card */}
                            <div className="bg-black/40 border border-white/5 rounded-xl p-6 flex flex-col gap-4">
                                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                    <span className="text-lg font-bold text-white">{selectedPlan.name} Plan</span>
                                    <span className="text-2xl font-bold text-netflix-red">{selectedPlan.price}<span className="text-xs text-netflix-gray font-normal">/mo</span></span>
                                </div>

                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-netflix-gray">Video Quality</span>
                                        <span className="font-bold text-white">{selectedPlan.quality}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-netflix-gray">Max Resolution</span>
                                        <span className="font-bold text-white">{selectedPlan.resolution}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-netflix-gray">Screen Limit</span>
                                        <span className="font-bold text-white">{selectedPlan.screens}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-netflix-gray">Offline Downloads</span>
                                        <span className="font-bold text-white">{selectedPlan.downloads}</span>
                                    </div>
                                    <div className="flex justify-between border-t border-white/5 pt-3">
                                        <span className="text-netflix-gray">Supported Devices</span>
                                        <span className="font-bold text-white text-right max-w-[200px] leading-tight">{selectedPlan.devices}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-netflix-gray italic leading-relaxed">
                                {selectedPlan.extra} HD and Ultra HD availability subject to your internet service and device capabilities. Cancel online anytime.
                            </p>

                            {/* Action Buttons */}
                            <div className="mt-2">
                                <button
                                    onClick={() => setSelectedPlan(null)}
                                    className="w-full py-3 bg-netflix-red hover:bg-red-700 text-white rounded-md font-bold hover:shadow-[0_0_20px_rgba(229,9,20,0.4)] transition-all cursor-none"
                                >
                                    Got It
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
