"use client"

import type { WebsiteState } from "@/lib/website-initial-state"
import { HeroSection } from "./website-components/hero-section"
import { ServicesSection } from "./website-components/services-section"
import { AnimatePresence, motion } from "framer-motion"

const componentMap = {
  hero: HeroSection,
  services: ServicesSection,
  // Other components would be mapped here
}

export function WebsiteRenderer({ state }: { state: WebsiteState }) {
  return (
    <div className={state.theme.font}>
      <AnimatePresence>
        {state.components.map((component, index) => {
          const Component = componentMap[component.type as keyof typeof componentMap]
          if (!Component) return null

          return (
            <motion.div
              key={component.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              <Component {...component.content} />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
