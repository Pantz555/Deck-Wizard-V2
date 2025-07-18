"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AIVoiceInterface } from "@/components/voice/ai-voice-interface"
import { NavigationHeader } from "@/components/layout/navigation-header"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Mic, Zap, Globe } from "lucide-react"

export default function CreatePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check authentication
    const authStatus = localStorage.getItem("isAuthenticated")
    if (!authStatus) {
      router.push("/login?redirectTo=/create")
      return
    }
    setIsAuthenticated(true)
    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">AI Website Builder</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4">
            Describe your business and watch as our AI creates a stunning, professional website tailored just for you.
          </p>
        </div>

        <AIVoiceInterface />

        <div className="mt-24">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto mb-4 bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center">
                  <Mic className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl font-semibold">1. Speak Your Vision</CardTitle>
                <CardDescription className="mt-2">
                  Tell us about your business, your goals, and what you want your website to achieve.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto mb-4 bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center">
                  <Zap className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl font-semibold">2. AI Creates Magic</CardTitle>
                <CardDescription className="mt-2">
                  Our AI analyzes your needs and generates a beautiful, professional website in seconds.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto mb-4 bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center">
                  <Globe className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl font-semibold">3. Publish & Share</CardTitle>
                <CardDescription className="mt-2">
                  Review, customize if needed, and publish your website to the world with one click.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
