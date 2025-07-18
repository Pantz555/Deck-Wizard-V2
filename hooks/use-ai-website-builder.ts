"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
}

export interface BusinessProfile {
  businessType?: string
  targetAudience?: string
  uniqueValue?: string
  goals?: string
  completeness: number
}

export interface WebsiteData {
  hero: {
    title: string
    subtitle: string
    ctaText: string
  }
  about: {
    title: string
    content: string
  }
  services: Array<{
    title: string
    description: string
    icon: string
  }>
  contact: {
    phone?: string
    email?: string
    address?: string
  }
}

export function useAIWebsiteBuilder() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm Spark AI. I'll help you build an amazing website. What type of business do you run?",
      timestamp: new Date(),
      suggestions: ["Coffee Shop", "Restaurant", "Retail Store", "Service Business"],
    },
  ])

  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>({
    completeness: 0,
  })

  const [websiteData, setWebsiteData] = useState<WebsiteData>({
    hero: {
      title: "Welcome to Your Business",
      subtitle: "We'll customize this based on your business",
      ctaText: "Get Started",
    },
    about: {
      title: "About Us",
      content: "Tell us about your business and we'll create compelling content.",
    },
    services: [],
    contact: {},
  })

  const [isLoading, setIsLoading] = useState(false)
  const [currentStage, setCurrentStage] = useState(1)
  const [isBuilding, setIsBuilding] = useState(false)

  // Handle website building process
  useEffect(() => {
    if (isBuilding) {
      // Store the created website data in localStorage so dashboard can show it
      const newWebsite = {
        id: Date.now().toString(),
        name: businessProfile.businessType
          ? `${businessProfile.businessType.charAt(0).toUpperCase() + businessProfile.businessType.slice(1)} Website`
          : "My New Website",
        url: `${businessProfile.businessType || "website"}.com`,
        status: "published" as const,
        lastModified: "Just now",
        views: 0,
        conversions: 0,
        businessProfile,
        websiteData,
      }

      // Get existing websites from localStorage
      const existingWebsites = JSON.parse(localStorage.getItem("userWebsites") || "[]")
      const updatedWebsites = [newWebsite, ...existingWebsites]
      localStorage.setItem("userWebsites", JSON.stringify(updatedWebsites))

      // Set a flag to show the welcome message
      sessionStorage.setItem("newWebsiteCreated", "true")

      const timer = setTimeout(() => {
        router.push("/dashboard")
      }, 4000) // Increased to 4 seconds to show the full building animation

      return () => clearTimeout(timer)
    }
  }, [isBuilding, router, businessProfile, websiteData])

  const sendMessage = useCallback(
    async (content: string) => {
      // Add user message
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMessage])
      setIsLoading(true)

      try {
        const response = await fetch("/api/ai/conversation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [...messages, userMessage],
            businessProfile,
          }),
        })

        if (!response.ok) throw new Error("Failed to get AI response")

        const data = await response.json()

        // Add AI response
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.response,
          timestamp: new Date(),
          suggestions: data.suggestions,
        }

        setMessages((prev) => [...prev, aiMessage])
        setBusinessProfile(data.businessProfile)
        setCurrentStage(data.stage)

        // Check if we're ready to build
        if (data.readyToBuild) {
          if (content.toLowerCase().includes("build it") || content.toLowerCase().includes("let's build")) {
            setIsBuilding(true)
          }
        }

        // Update website preview based on new profile
        updateWebsitePreview(data.businessProfile)
      } catch (error) {
        console.error("Error sending message:", error)

        // Fallback response
        const fallbackMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "I'm having trouble connecting right now. Could you tell me more about your business?",
          timestamp: new Date(),
          suggestions: ["Try again", "Tell me more", "Skip this step"],
        }

        setMessages((prev) => [...prev, fallbackMessage])
      } finally {
        setIsLoading(false)
      }
    },
    [messages, businessProfile, router],
  )

  const updateWebsitePreview = useCallback((profile: BusinessProfile) => {
    setWebsiteData((prev) => ({
      ...prev,
      hero: {
        title: profile.businessType
          ? `Welcome to ${profile.businessType.charAt(0).toUpperCase() + profile.businessType.slice(1)}`
          : "Welcome to Your Business",
        subtitle: profile.uniqueValue || "We'll customize this based on your business",
        ctaText: profile.goals?.includes("booking")
          ? "Book Now"
          : profile.goals?.includes("shop")
            ? "Shop Now"
            : "Get Started",
      },
      about: {
        title: "About Us",
        content: profile.uniqueValue
          ? `${profile.uniqueValue}. We're dedicated to serving ${profile.targetAudience || "our customers"}.`
          : "Tell us about your business and we'll create compelling content.",
      },
    }))
  }, [])

  return {
    messages,
    businessProfile,
    websiteData,
    isLoading,
    currentStage,
    isBuilding,
    sendMessage,
  }
}
