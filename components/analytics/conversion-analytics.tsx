"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts"
import type { ConversionAnalytics as ConversionAnalyticsType } from "@/lib/types/analytics"
import { Target, TrendingUp, Users, DollarSign, ArrowRight, AlertCircle } from "lucide-react"

interface ConversionAnalyticsProps {
  data: ConversionAnalyticsType
}

const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"]

export function ConversionAnalytics({ data }: ConversionAnalyticsProps) {
  const getGoalStatus = (achieved: number, target: number) => {
    const percentage = (achieved / target) * 100
    if (percentage >= 100) return { status: "completed", color: "text-green-600", bgColor: "bg-green-100" }
    if (percentage >= 75) return { status: "on-track", color: "text-blue-600", bgColor: "bg-blue-100" }
    if (percentage >= 50) return { status: "behind", color: "text-yellow-600", bgColor: "bg-yellow-100" }
    return { status: "critical", color: "text-red-600", bgColor: "bg-red-100" }
  }

  const getGoalIcon = (type: string) => {
    switch (type) {
      case "form_submission":
        return <Target className="h-4 w-4" />
      case "purchase":
        return <DollarSign className="h-4 w-4" />
      case "page_view":
        return <Users className="h-4 w-4" />
      default:
        return <Target className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Goals Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        {data.goals.map((goal) => {
          const status = getGoalStatus(goal.achieved, goal.target)
          const percentage = Math.min((goal.achieved / goal.target) * 100, 100)

          return (
            <Card key={goal.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{goal.name}</CardTitle>
                {getGoalIcon(goal.type)}
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{goal.achieved}</span>
                    <span className="text-sm text-muted-foreground">/ {goal.target}</span>
                  </div>

                  <Progress value={percentage} className="h-2" />

                  <div className="flex items-center justify-between">
                    <Badge className={status.bgColor + " " + status.color}>{percentage.toFixed(0)}% Complete</Badge>
                    <span className="text-sm font-medium">{goal.conversionRate}% CVR</span>
                  </div>

                  {goal.value && (
                    <div className="text-sm text-muted-foreground">
                      Value: ${(goal.achieved * goal.value).toLocaleString()}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Conversion Funnels */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Funnels</CardTitle>
          <p className="text-sm text-muted-foreground">Track user journey through your conversion process</p>
        </CardHeader>
        <CardContent>
          {data.funnels.map((funnel) => (
            <div key={funnel.name} className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-medium">{funnel.name}</h4>
                <Badge variant="outline">{funnel.overallConversionRate}% Overall CVR</Badge>
              </div>

              <div className="space-y-3">
                {funnel.steps.map((step, index) => (
                  <div key={step.name} className="relative">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{step.name}</p>
                          <p className="text-sm text-muted-foreground">{step.visitors.toLocaleString()} visitors</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-lg font-bold text-green-600">{step.conversionRate}%</p>
                          <p className="text-xs text-muted-foreground">Conversion</p>
                        </div>

                        {step.dropOffRate > 0 && (
                          <div className="text-right">
                            <p className="text-lg font-bold text-red-600">{step.dropOffRate}%</p>
                            <p className="text-xs text-muted-foreground">Drop-off</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {index < funnel.steps.length - 1 && (
                      <div className="flex justify-center my-2">
                        <ArrowRight className="h-5 w-5 text-gray-400" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Funnel Optimization Suggestions */}
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h5 className="font-medium text-blue-800">Optimization Opportunity</h5>
                    <p className="text-sm text-blue-700 mt-1">
                      The biggest drop-off occurs at "
                      {
                        funnel.steps.find(
                          (s) => s.dropOffRate === Math.max(...funnel.steps.map((step) => step.dropOffRate)),
                        )?.name
                      }
                      ". Consider simplifying this step or adding trust signals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Attribution Analysis */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Attribution Analysis</CardTitle>
            <p className="text-sm text-muted-foreground">How different channels contribute to conversions</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.attributionData.map((attribution) => (
                <div key={attribution.channel} className="p-3 border rounded-lg">
                  <h4 className="font-medium mb-2">{attribution.channel}</h4>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-center">
                      <p className="font-bold text-blue-600">{attribution.firstTouch}</p>
                      <p className="text-muted-foreground">First Touch</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-green-600">{attribution.assisted}</p>
                      <p className="text-muted-foreground">Assisted</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-purple-600">{attribution.lastTouch}</p>
                      <p className="text-muted-foreground">Last Touch</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Attribution Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.attributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ channel, lastTouch }) => `${channel}: ${lastTouch}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="lastTouch"
                  >
                    {data.attributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Journey */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Journey</CardTitle>
          <p className="text-sm text-muted-foreground">Average path users take from awareness to conversion</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
            {data.customerJourney.map((step, index) => (
              <div key={step.step} className="flex-1 text-center">
                <div className="relative">
                  <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-lg font-bold">{index + 1}</span>
                  </div>
                  {index < data.customerJourney.length - 1 && (
                    <ArrowRight className="hidden md:block absolute top-6 -right-8 h-6 w-6 text-gray-400" />
                  )}
                </div>

                <h4 className="font-medium mb-1">{step.step}</h4>
                <p className="text-sm text-muted-foreground mb-2">{step.visitors.toLocaleString()} visitors</p>
                <p className="text-xs text-muted-foreground">
                  Avg. time: {Math.floor(step.timeSpent / 60)}m {step.timeSpent % 60}s
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Conversion Optimization Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Optimization</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-green-800">High Performing Goal</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Your "
                    {
                      data.goals.find(
                        (g) => g.conversionRate === Math.max(...data.goals.map((goal) => goal.conversionRate)),
                      )?.name
                    }
                    " goal has a {Math.max(...data.goals.map((goal) => goal.conversionRate))}% conversion rate -
                    consider applying similar strategies to other goals.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-yellow-800">Improvement Opportunity</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    Focus on improving your funnel's biggest drop-off point to potentially increase overall conversions
                    by 15-25%.
                  </p>
                  <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                    View Optimization Guide
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
