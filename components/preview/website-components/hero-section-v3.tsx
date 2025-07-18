"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

interface HeroSectionV3Props {
  hero: {
    headline: string
    subheadline: string
    ctaText: string
  }
  theme: {
    primaryColor: string
    secondaryColor: string
    font: string
  }
  primaryGradient: string
}

export function HeroSectionV3({ hero, theme, primaryGradient }: HeroSectionV3Props) {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, ${theme.primaryColor === "purple" ? "#8b5cf6" : "#3b82f6"} 2px, transparent 2px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h1
            className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 ${
              theme.font === "modern" ? "font-sans" : theme.font === "classic" ? "font-serif" : "font-mono"
            }`}
          >
            <span className={`bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent`}>{hero.headline}</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">{hero.subheadline}</p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className={`bg-gradient-to-r ${primaryGradient} hover:opacity-90 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              {hero.ctaText}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="px-8 py-3 text-lg font-semibold border-2 hover:bg-gray-50 transition-all duration-300 bg-transparent"
            >
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-sm text-gray-500">Trusted by 1000+ customers</div>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <div key={star} className="w-4 h-4 bg-yellow-400 rounded-sm" />
              ))}
              <span className="text-sm text-gray-500 ml-2">4.9/5 rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div
        className={`absolute top-20 left-10 w-20 h-20 bg-gradient-to-r ${primaryGradient} rounded-full opacity-10 animate-pulse`}
      />
      <div
        className={`absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r ${primaryGradient} rounded-full opacity-10 animate-pulse delay-1000`}
      />
    </section>
  )
}
