"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Palette, Layout, Zap, CheckCircle, Rocket } from "lucide-react"
import confetti from "canvas-confetti"

interface BusinessInfo {
  name?: string
  type?: string
  description?: string
  targetAudience?: string
  location?: string
}

interface WebsiteGenerationProgressProps {
  stage: number
  businessInfo: BusinessInfo
  onComplete: () => void
}

const stages = [
  {
    id: 1,
    title: "Analyzing Your Business",
    description: "Understanding your unique value proposition",
    icon: Sparkles,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    id: 2,
    title: "Designing Your Brand",
    description: "Creating colors and visual identity",
    icon: Palette,
    color: "text-pink-600",
    bgColor: "bg-pink-100",
  },
  {
    id: 3,
    title: "Building Your Layout",
    description: "Structuring pages and content sections",
    icon: Layout,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    id: 4,
    title: "Optimizing Performance",
    description: "Making it fast and mobile-friendly",
    icon: Zap,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    id: 5,
    title: "Website Complete!",
    description: "Your professional website is ready",
    icon: CheckCircle,
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
  },
]

export function WebsiteGenerationProgress({ stage, businessInfo, onComplete }: WebsiteGenerationProgressProps) {
  const [currentStage, setCurrentStage] = useState(0)
  const [progress, setProgress] = useState(0)
  const [showCelebration, setShowCelebration] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStage((prev) => {
        if (prev < stage) {
          return prev + 1
        }
        return prev
      })
    }, 2000)

    return () => clearInterval(timer)
  }, [stage])

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const targetProgress = (currentStage / stages.length) * 100
        if (prev < targetProgress) {
          return Math.min(prev + 2, targetProgress)
        }
        return prev
      })
    }, 50)

    return () => clearInterval(progressTimer)
  }, [currentStage])

  useEffect(() => {
    if (currentStage >= stages.length) {
      setShowCelebration(true)

      // Trigger confetti
      const duration = 3000
      const end = Date.now() + duration

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ["#8B5CF6", "#EC4899", "#06B6D4"],
        })
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ["#8B5CF6", "#EC4899", "#06B6D4"],
        })

        if (Date.now() < end) {
          requestAnimationFrame(frame)
        }
      }
      frame()

      // Call onComplete after celebration
      setTimeout(() => {
        onComplete()
      }, 4000)
    }
  }, [currentStage, onComplete])

  const businessName = businessInfo.name || "Your Business"
  const businessType = businessInfo.type || "business"

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-8">
      <Card className="w-full max-w-2xl shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
        <CardContent className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Rocket className="w-12 h-12 text-purple-600 mr-3" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Creating Your Website
              </h1>
            </div>
            <p className="text-lg text-gray-600">
              Building a professional website for <span className="font-semibold text-purple-700">{businessName}</span>
            </p>
            <Badge variant="outline" className="mt-2 border-purple-200 text-purple-700">
              {businessType.replace("_", " ").toUpperCase()}
            </Badge>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Overall Progress</span>
              <span className="text-sm font-bold text-purple-600">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3 bg-gray-200" />
          </div>

          {/* Stages */}
          <div className="space-y-4">
            {stages.map((stageInfo, index) => {
              const isActive = currentStage === index + 1
              const isCompleted = currentStage > index + 1
              const isUpcoming = currentStage < index + 1

              const Icon = stageInfo.icon

              return (
                <div
                  key={stageInfo.id}
                  className={`flex items-center p-4 rounded-lg border-2 transition-all duration-500 ${
                    isActive
                      ? `${stageInfo.bgColor} border-current ${stageInfo.color} scale-105 shadow-lg`
                      : isCompleted
                        ? "bg-green-50 border-green-200 text-green-700"
                        : "bg-gray-50 border-gray-200 text-gray-500"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center mr-4 ${
                      isActive
                        ? `${stageInfo.bgColor} ${stageInfo.color}`
                        : isCompleted
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className={`w-6 h-6 ${isActive ? "animate-pulse" : ""}`} />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3
                      className={`font-semibold text-lg ${
                        isActive ? stageInfo.color : isCompleted ? "text-green-700" : "text-gray-500"
                      }`}
                    >
                      {stageInfo.title}
                    </h3>
                    <p
                      className={`text-sm ${
                        isActive ? "text-current opacity-80" : isCompleted ? "text-green-600" : "text-gray-400"
                      }`}
                    >
                      {stageInfo.description}
                    </p>
                  </div>

                  {isActive && (
                    <div className="flex-shrink-0">
                      <div className="flex space-x-1">
                        <div
                          className="w-2 h-2 bg-current rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <div
                          className="w-2 h-2 bg-current rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <div
                          className="w-2 h-2 bg-current rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Celebration Message */}
          {showCelebration && (
            <div className="mt-8 text-center">
              <div className="animate-bounce mb-4">
                <Sparkles className="w-16 h-16 text-yellow-500 mx-auto" />
              </div>
              <h2 className="text-2xl font-bold text-green-700 mb-2">🎉 Congratulations! 🎉</h2>
              <p className="text-lg text-gray-700 mb-4">
                Your website for <span className="font-bold text-purple-700">{businessName}</span> is ready!
              </p>
              <p className="text-sm text-gray-600">Redirecting to your new website editor...</p>
            </div>
          )}

          {/* Business Info Summary */}
          {!showCelebration && (
            <div className="mt-8 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
              <h4 className="font-semibold text-purple-700 mb-2">Website Features Being Created:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>Professional Design</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>Mobile Responsive</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>SEO Optimized</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>Fast Loading</span>
                </div>
                {businessInfo.targetAudience && (
                  <div className="flex items-center col-span-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Targeted for {businessInfo.targetAudience}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
