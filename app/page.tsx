'use client'

import { useState, useEffect } from 'react'
import Hero from '@/components/Hero'
import StatsTicker from '@/components/StatsTicker'
import HorizontalReel from '@/components/HorizontalReel'
import FeatureCards from '@/components/FeatureCards'
import FloatingCards from '@/components/FloatingCards'
import FilmStripTimeline from '@/components/FilmStripTimeline'
import ComparisonTable from '@/components/ComparisonTable'
import DevicesSection from '@/components/DevicesSection'
import Testimonials from '@/components/Testimonials'
import PlansSection from '@/components/PlansSection'
import Footer from '@/components/Footer'
import Loader from '@/components/Loader'
import GrainOverlay from '@/components/GrainOverlay'
import ScrollProgress from '@/components/ScrollProgress'
import { motion, AnimatePresence } from 'framer-motion'

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Hide loader after 3.5 seconds to allow the slower cinematic 3D N ribbon animation to fully complete
    const t = setTimeout(() => setLoading(false), 3500)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <GrainOverlay />
      <ScrollProgress />
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="min-h-screen relative bg-netflix-black text-white selection:bg-netflix-red selection:text-white overflow-hidden"
          >
            <Hero />
            <StatsTicker />

            {/* Added Cinematic Scroll Reel */}
            <HorizontalReel />

            {/* Split original feature cards into advanced parts */}
            <FeatureCards />

            {/* 3D Floating Scene Cards */}
            <FloatingCards />

            <DevicesSection />
            <Testimonials />

            {/* New Timeline & Comparison */}
            <FilmStripTimeline />
            <ComparisonTable />

            <PlansSection />
            <Footer />

          </motion.main>
        )}
      </AnimatePresence>
    </>
  )
}
