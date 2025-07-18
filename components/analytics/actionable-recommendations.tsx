"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import type { ActionableRecommendation } from "@/lib/types/analytics"
import { Lightbulb, TrendingUp, Zap, Clock, CheckCircle, ArrowRight } from "lucide-react"

interface ActionableRecommendationsProps {
  recommendations: ActionableRecommendation[]
}

export function ActionableRecommendations({ recommendations }: ActionableRecommendationsProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case "high":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "medium":
        return <Zap className="h-4 w-4 text-yellow-600" />
      case "low":
        return <Clock className="h-4 w-4 text-gray-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "seo":
        return "🔍"
      case "performance":
        return "⚡"
      case "conversion":
        return "🎯"
      case "content":
        return "📝"
      case "technical":
        return "🔧"
      default:
        return "💡"
    }
  }

  const getEffortScore = (effort: string) => {
    switch (effort) {
      case "low":
        return 25
      case "medium":
        return 50
      case "high":
        return 75
      default:
        return 50
    }
  }

  const getImpactScore = (impact: string) => {
    switch (impact) {
      case "high":
        return 90
      case "medium":
        return 60
      case "low":
        return 30
      default:
        return 50
    }
  }

  // Sort recommendations by priority and impact
  const sortedRecommendations = [...recommendations].sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    const impactOrder = { high: 3, medium: 2, low: 1 }

    const aPriority = priorityOrder[a.priority as keyof typeof priorityOrder] || 0
    const bPriority = priorityOrder[b.priority as keyof typeof priorityOrder] || 0
    const aImpact = impactOrder[a.impact as keyof typeof impactOrder] || 0
    const bImpact = impactOrder[b.impact as keyof typeof impactOrder] || 0

    return bPriority + bImpact - (aPriority + aImpact)
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          Actionable Recommendations
        </CardTitle>
        <p className="text-sm text-muted-foreground">AI-powered insights to improve your website performance</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {sortedRecommendations.map((recommendation) => (
            <div key={recommendation.id} className="p-6 border rounded-lg hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{getCategoryIcon(recommendation.category)}</div>
                  <div>
                    <h3 className="text-lg font-semibold">{recommendation.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{recommendation.description}</p>
                  </div>
                </div>
                <Badge className={getPriorityColor(recommendation.priority)}>{recommendation.priority} priority</Badge>
              </div>

              {/* Metrics */}
              <div className="grid gap-4 md:grid-cols-3 mb-4">
                <div className="flex items-center gap-2">
                  {getImpactIcon(recommendation.impact)}
                  <div>
                    <p className="text-sm font-medium">Impact</p>
                    <div className="flex items-center gap-2">
                      <Progress value={getImpactScore(recommendation.impact)} className="h-2 w-16" />
                      <span className="text-xs text-muted-foreground capitalize">{recommendation.impact}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium">Effort</p>
                    <div className="flex items-center gap-2">
                      <Progress value={getEffortScore(recommendation.effort)} className="h-2 w-16" />
                      <span className="text-xs text-muted-foreground capitalize">{recommendation.effort}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <div>
                    <p className="text-sm font-medium">Est. Improvement</p>
                    <p className="text-xs text-green-600 font-medium">{recommendation.estimatedImprovement}</p>
                  </div>
                </div>
              </div>

              {/* Action Steps */}
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Action Steps:</h4>
                <div className="space-y-2">
                  {recommendation.actionSteps.map((step, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-5 h-5 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-sm text-gray-700">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <Button size="sm" className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Implement Now
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}

          {/* Summary Card */}
          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-purple-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-purple-800">Quick Wins Available</h4>
                <p className="text-sm text-purple-700 mt-1">
                  You have {recommendations.filter((r) => r.effort === "low" && r.impact === "high").length}{" "}
                  high-impact, low-effort improvements that could boost your performance by up to 40% within the next
                  week.
                </p>
                <Button variant="outline" size="sm" className="mt-3 bg-transparent">
                  View Implementation Guide
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
