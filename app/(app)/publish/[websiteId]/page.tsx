"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { PublishingWorkflow } from "@/components/publishing/publishing-workflow"
import { NavigationHeader } from "@/components/layout/navigation-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Globe } from "lucide-react"

export default function PublishWebsitePage() {
  const params = useParams()
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [websiteData, setWebsiteData] = useState(null)

  useEffect(() => {
    // Check authentication
    const authStatus = localStorage.getItem("isAuthenticated")
    if (!authStatus) {
      router.push("/login?redirectTo=/publish/" + params.websiteId)
      return
    }

    // Load website data
    const loadWebsiteData = async () => {
      try {
        // In a real app, this would fetch from your API
        const mockWebsiteData = {
          id: params.websiteId,
          name: "My Business Website",
          type: "restaurant",
          content: {
            hero: { title: "Welcome to My Restaurant", subtitle: "Delicious food, great atmosphere" },
            about: { title: "About Us", content: "We've been serving the community for over 10 years..." },
            services: [
              { name: "Dine In", description: "Comfortable seating for all occasions" },
              { name: "Takeout", description: "Quick and convenient pickup" },
              { name: "Catering", description: "Perfect for your special events" },
            ],
            contact: {
              phone: "(555) 123-4567",
              email: "info@myrestaurant.com",
              address: "123 Main St, City, State 12345",
            },
          },
        }
        setWebsiteData(mockWebsiteData)
      } catch (error) {
        console.error("Failed to load website data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    setIsAuthenticated(true)
    loadWebsiteData()
  }, [params.websiteId, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!isAuthenticated || !websiteData) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" size="sm" onClick={() => router.back()} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Globe className="w-6 h-6 text-purple-600" />
              <h1 className="text-2xl font-bold text-gray-900">Publish Website</h1>
            </div>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-lg">{websiteData.name}</h2>
                  <p className="text-muted-foreground capitalize">{websiteData.type.replace("_", " ")} Website</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Website ID</div>
                  <div className="font-mono text-sm">{websiteData.id}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Publishing Workflow */}
        <PublishingWorkflow websiteData={websiteData} />
      </main>
    </div>
  )
}
