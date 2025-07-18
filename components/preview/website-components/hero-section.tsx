"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface HeroSectionProps {
  headline?: string
  subheadline?: string
}

export function HeroSection({ headline, subheadline }: HeroSectionProps) {
  return (
    <section className="w-full py-20 lg:py-32 bg-soft-gray text-center">
      <div className="container mx-auto px-4">
        <motion.h1
          key={headline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-4xl lg:text-6xl font-bold text-charcoal mb-4"
        >
          {headline || "Your Amazing Headline"}
        </motion.h1>
        <motion.p
          key={subheadline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
        >
          {subheadline || "A compelling description of what you do."}
        </motion.p>
        <Button size="lg" className="bg-spark-purple hover:bg-spark-purple-hover">
          Get Started
        </Button>
      </div>
    </section>
  )
}
