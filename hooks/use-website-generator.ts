"use client"

import { useState, useCallback } from "react"
import { WebsiteGenerationEngine, type GeneratedWebsite, type BusinessProfile, type WebsiteSection } from "@/lib/website-generation-engine"

export function useWebsiteGenerator() {
  const [generatedWebsite, setGeneratedWebsite] = useState<GeneratedWebsite | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const engine = new WebsiteGenerationEngine()

  const generateWebsite = useCallback(async (businessProfile: BusinessProfile) => {
    setIsGenerating(true)
    setError(null)

    try {
      // Simulate generation time for better UX
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const website = engine.generateWebsite(businessProfile)
      setGeneratedWebsite(website)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate website')
    } finally {
      setIsGenerating(false)
    }
  }, [])

  const updateWebsite = useCallback(async (businessProfile: BusinessProfile) => {
    if (!generatedWebsite) return

    setIsGenerating(true)
    try {
      const updatedWebsite = engine.updateWebsite(generatedWebsite, businessProfile)
      setGeneratedWebsite(updatedWebsite)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update website')
    } finally {
      setIsGenerating(false)
    }
  }, [generatedWebsite])

  const regenerateSection = useCallback(async (sectionType: string) => {
    if (!generatedWebsite) return

    try {
      const newSection = engine.regenerateSection(generatedWebsite, sectionType)
      if (newSection) {
        setGeneratedWebsite(prev => {
          if (!prev) return null
          
          const updatedSections = prev.sections.map(section => 
            section.type === sectionType ? newSection : section
          )
          
          return {
            ...prev,
            sections: updatedSections,
            metadata: {
              ...prev.metadata,
              updatedAt: new Date()
            }
          }
        })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to regenerate section')
    }
  }, [generatedWebsite])

  const toggleSectionVisibility = useCallback((sectionId: string) => {
    setGeneratedWebsite(prev => {
      if (!prev) return null
      
      const updatedSections = prev.sections.map(section =>
        section.id === sectionId ? { ...section, visible: !section.visible } : section
      )
      
      return {
        ...prev,
        sections: updatedSections
      }
    })
  }, [])

  const exportWebsite = useCallback(() => {
    if (!generatedWebsite) return null

    return {
      html: generatedWebsite.html,
      css: generatedWebsite.css,
      metadata: generatedWebsite.metadata
    }
  }, [generatedWebsite])

  return {
    generatedWebsite,
    isGenerating,
    error,
    generateWebsite,
    updateWebsite,
    regenerateSection,
    toggleSectionVisibility,
    exportWebsite
  }
}
