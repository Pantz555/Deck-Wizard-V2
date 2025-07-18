"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Palette, Layout, Type, ImageIcon, Zap } from "lucide-react"

interface WebsiteGenerationProgressProps {
  isGenerating: boolean
  businessType?: string
}

const generationSteps = [
  { id: "analyzing", label: "Analyzing Business Profile", icon: Sparkles, duration: 800 },
  { id: "theme", label: "Selecting Theme & Colors", icon: Palette, duration: 600 },
  { id: "layout", label: "Creating Layout Structure", icon: Layout, duration: 700 },
  { id: "content", label: "Generating Content", icon: Type, duration: 900 },
  { id: "images", label: "Adding Visual Elements", icon: ImageIcon, duration: 500 },
  { id: "finalizing", label: "Finalizing Website", icon: Zap, duration: 400 },
]

export function WebsiteGenerationProgress({ isGenerating, businessType }: WebsiteGenerationProgressProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isGenerating) {
      setCurrentStep(0)
      setProgress(0)
      return
    }

    let stepIndex = 0
    const totalProgress = 0

    const runStep = () => {
      if (stepIndex >= generationSteps.length) {
        setProgress(100)
        return
      }

      const step = generationSteps[stepIndex]
      setCurrentStep(stepIndex)

      // Animate progress for current step
      const stepProgress = (stepIndex / generationSteps.length) * 100
      const nextStepProgress = ((stepIndex + 1) / generationSteps.length) * 100

      let currentProgress = stepProgress
      const progressIncrement = (nextStepProgress - stepProgress) / 20

      const progressInterval = setInterval(() => {
        currentProgress += progressIncrement
        setProgress(Math.min(currentProgress, nextStepProgress))

        if (currentProgress >= nextStepProgress) {
          clearInterval(progressInterval)
          stepIndex++
          setTimeout(runStep, 100)
        }
      }, step.duration / 20)
    }

    runStep()
  }, [isGenerating])

  if (!isGenerating) return null

  const currentStepData = generationSteps[currentStep]
  const CurrentIcon = currentStepData?.icon || Sparkles

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardContent className="p-6">
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <h3 className="text-lg font-semibold">Creating Your Website</h3>
          </div>

          {businessType && (
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
              {businessType.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())} Website
            </Badge>
          )}

          <div className="space-y-4">
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                  <CurrentIcon className="w-8 h-8 text-purple-600 animate-pulse" />
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full opacity-20 animate-ping"></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{currentStepData?.label}</span>
                <span className="text-muted-foreground">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              {generationSteps.map((step, index) => {
                const StepIcon = step.icon
                const isCompleted = index < currentStep
                const isCurrent = index === currentStep

                return (
                  <div
                    key={step.id}
                    className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                      isCompleted
                        ? "bg-green-50 text-green-700"
                        : isCurrent
                          ? "bg-purple-50 text-purple-700"
                          : "bg-gray-50 text-gray-400"
                    }`}
                  >
                    <StepIcon className="w-4 h-4" />
                    <span className="text-center leading-tight">{step.label.split(" ")[0]}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="text-sm text-muted-foreground">Hang tight! We're crafting something amazing for you...</div>
        </div>
      </CardContent>
    </Card>
  )
}
