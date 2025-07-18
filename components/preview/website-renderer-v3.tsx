"use client"

import { HeroSectionV3 } from "./website-components/hero-section-v3"
import { AboutSectionV3 } from "./website-components/about-section-v3"
import { ServicesSectionV3 } from "./website-components/services-section-v3"
import { TestimonialsSection } from "./website-components/testimonials-section"
import { ContactSection } from "./website-components/contact-section"
import type { WebsiteState } from "@/hooks/use-ai-website-builder"

interface WebsiteRendererV3Props {
  state: WebsiteState
}

export function WebsiteRendererV3({ state }: WebsiteRendererV3Props) {
  const themeColors = {
    blue: "from-blue-600 to-blue-700",
    purple: "from-purple-600 to-purple-700",
    green: "from-green-600 to-green-700",
    orange: "from-orange-600 to-orange-700",
    red: "from-red-600 to-red-700",
    pink: "from-pink-600 to-pink-700",
  }

  const primaryGradient = themeColors[state.theme.primaryColor as keyof typeof themeColors] || themeColors.blue

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Always shown */}
      {state.components.includes("hero") && (
        <HeroSectionV3 hero={state.hero} theme={state.theme} primaryGradient={primaryGradient} />
      )}

      {/* About Section */}
      {state.components.includes("about") && state.about.highlights.length > 0 && (
        <AboutSectionV3 about={state.about} theme={state.theme} primaryGradient={primaryGradient} />
      )}

      {/* Services Section */}
      {state.components.includes("services") && state.services.length > 0 && (
        <ServicesSectionV3 services={state.services} theme={state.theme} primaryGradient={primaryGradient} />
      )}

      {/* Testimonials Section */}
      {state.components.includes("testimonials") && state.testimonials.length > 0 && (
        <TestimonialsSection testimonials={state.testimonials} theme={state.theme} primaryGradient={primaryGradient} />
      )}

      {/* Contact Section */}
      {state.components.includes("contact") && (
        <ContactSection contact={state.contact} theme={state.theme} primaryGradient={primaryGradient} />
      )}
    </div>
  )
}
