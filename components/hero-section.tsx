"use client"
import { PropertySearch } from "@/components/property-search"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/modern-luxury-living-room-with-blue-sofa-and-elega.jpg"
          alt="Intérieur moderne élégant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Animated Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-6 text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.7)] text-balance"
          >
            Trouvez votre bien immobilier idéal
          </motion.h1>

          {/* Search Component */}
          <div className="max-w-4xl mx-auto">
            <PropertySearch />
          </div>
        </div>
      </div>
    </section>
  )
}
