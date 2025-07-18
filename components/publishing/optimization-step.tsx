"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Zap, ImageIcon, Code, Smartphone, Search, ArrowLeft, ArrowRight, CheckCircle, Loader2 } from "lucide-react"
import type { WebsiteOptimization, SEOSettings } from "@/lib/types/publishing"

interface OptimizationStepProps {
  websiteData: any
  seoSettings: SEOSettings
  onNext: () => void
  onPrevious: () => void
}

export function OptimizationStep({ websiteData, seoSettings, onNext, onPrevious }: OptimizationStepProps) {
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimization, setOptimization] = useState<WebsiteOptimization | null>(null)
  const [currentTask, setCurrentTask] = useState("")

  const optimizationTasks = [
    { id: "images", name: "Optimizing Images", icon: ImageIcon, duration: 2000 },
    { id: "code", name: "Minifying Code", icon: Code, duration: 1500 },
    { id: "mobile", name: "Mobile Optimization", icon: Smartphone, duration: 1000 },
    { id: "seo", name: "SEO Enhancement", icon: Search, duration: 1500 },
    { id: "performance", name: "Performance Tuning", icon: Zap, duration: 2000 },
  ]

  useEffect(() => {
    startOptimization()
  }, [])

  const startOptimization = async () => {
    setIsOptimizing(true)

    for (const task of optimizationTasks) {
      setCurrentTask(task.name)
      await new Promise((resolve) => setTimeout(resolve, task.duration))
    }

    // Simulate final optimization results
    const results: WebsiteOptimization = {
      performance: 92 + Math.floor(Math.random() * 8),
      seo: 88 + Math.floor(Math.random() * 10),
      accessibility: 85 + Math.floor(Math.random() * 12),
      mobile: 95 + Math.floor(Math.random() * 5),
      overall: 0,
    }
    results.overall = Math.round((results.performance + results.seo + results.accessibility + results.mobile) / 4)

    setOptimization(results)
    setIsOptimizing(false)
    setCurrentTask("")
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 75) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBadgeColor = (score: number) => {
    if (score >= 90) return "bg-green-100 text-green-800"
    if (score >= 75) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-600" />
            Website Optimization
          </CardTitle>
          <p className="text-muted-foreground">
            We're optimizing your website for performance, SEO, and mobile devices.
          </p>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Optimization Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Optimization Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {isOptimizing ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Loader2 className="w-5 h-5 animate-spin text-purple-600" />
                  <span className="font-medium">{currentTask}</span>
                </div>
                <Progress value={75} className="h-2" />
                <p className="text-sm text-muted-foreground">This may take a few moments...</p>
              </div>
            ) : optimization ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Optimization Complete!</span>
                </div>
                <div className="text-center">
                  <div className={`text-4xl font-bold ${getScoreColor(optimization.overall)}`}>
                    {optimization.overall}
                  </div>
                  <div className="text-sm text-muted-foreground">Overall Score</div>
                </div>
              </div>
            ) : null}

            {/* Optimization Tasks */}
            <div className="space-y-3">
              {optimizationTasks.map((task, index) => {
                const TaskIcon = task.icon
                const isCompleted = !isOptimizing || optimization !== null
                const isCurrent = currentTask === task.name

                return (
                  <div key={task.id} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isCompleted
                          ? "bg-green-100 text-green-600"
                          : isCurrent
                            ? "bg-purple-100 text-purple-600"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : isCurrent ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <TaskIcon className="w-4 h-4" />
                      )}
                    </div>
                    <span
                      className={`text-sm ${
                        isCompleted
                          ? "text-green-600"
                          : isCurrent
                            ? "text-purple-600 font-medium"
                            : "text-muted-foreground"
                      }`}
                    >
                      {task.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Optimization Results */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Performance Scores</CardTitle>
          </CardHeader>
          <CardContent>
            {optimization ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className={`text-2xl font-bold ${getScoreColor(optimization.performance)}`}>
                      {optimization.performance}
                    </div>
                    <div className="text-sm text-muted-foreground">Performance</div>
                    <Badge className={`mt-1 ${getScoreBadgeColor(optimization.performance)}`}>
                      {optimization.performance >= 90
                        ? "Excellent"
                        : optimization.performance >= 75
                          ? "Good"
                          : "Needs Work"}
                    </Badge>
                  </div>

                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className={`text-2xl font-bold ${getScoreColor(optimization.seo)}`}>{optimization.seo}</div>
                    <div className="text-sm text-muted-foreground">SEO</div>
                    <Badge className={`mt-1 ${getScoreBadgeColor(optimization.seo)}`}>
                      {optimization.seo >= 90 ? "Excellent" : optimization.seo >= 75 ? "Good" : "Needs Work"}
                    </Badge>
                  </div>

                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className={`text-2xl font-bold ${getScoreColor(optimization.accessibility)}`}>
                      {optimization.accessibility}
                    </div>
                    <div className="text-sm text-muted-foreground">Accessibility</div>
                    <Badge className={`mt-1 ${getScoreBadgeColor(optimization.accessibility)}`}>
                      {optimization.accessibility >= 90
                        ? "Excellent"
                        : optimization.accessibility >= 75
                          ? "Good"
                          : "Needs Work"}
                    </Badge>
                  </div>

                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className={`text-2xl font-bold ${getScoreColor(optimization.mobile)}`}>
                      {optimization.mobile}
                    </div>
                    <div className="text-sm text-muted-foreground">Mobile</div>
                    <Badge className={`mt-1 ${getScoreBadgeColor(optimization.mobile)}`}>
                      {optimization.mobile >= 90 ? "Excellent" : optimization.mobile >= 75 ? "Good" : "Needs Work"}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    Images compressed and optimized
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    CSS and JavaScript minified
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    Mobile responsiveness verified
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    SEO meta tags optimized
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    Performance optimizations applied
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Zap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Optimization results will appear here</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={onPrevious} disabled={isOptimizing}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>

        <Button
          onClick={onNext}
          disabled={isOptimizing || !optimization}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          Continue to Deployment
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
