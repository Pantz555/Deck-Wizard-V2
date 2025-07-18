"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts"
import type { OverviewMetrics } from "@/lib/types/analytics"
import { TrendingUp, DollarSign, Users, Target } from "lucide-react"

interface OverviewDashboardProps {
  data: OverviewMetrics
}

export function OverviewDashboard({ data }: OverviewDashboardProps) {
  // Mock trend data for charts
  const trendData = [
    {
      date: "Week 1",
      visitors: data.totalVisitors * 0.2,
      conversions: data.totalVisitors * 0.2 * (data.conversionRate / 100),
    },
    {
      date: "Week 2",
      visitors: data.totalVisitors * 0.25,
      conversions: data.totalVisitors * 0.25 * (data.conversionRate / 100),
    },
    {
      date: "Week 3",
      visitors: data.totalVisitors * 0.22,
      conversions: data.totalVisitors * 0.22 * (data.conversionRate / 100),
    },
    {
      date: "Week 4",
      visitors: data.totalVisitors * 0.33,
      conversions: data.totalVisitors * 0.33 * (data.conversionRate / 100),
    },
  ]

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  return (
    <div className="space-y-6">
      {/* Growth Indicators */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+{data.growthRate}%</div>
            <p className="text-xs text-muted-foreground">Overall website growth</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unique Visitors</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.uniqueVisitors.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {((data.uniqueVisitors / data.totalVisitors) * 100).toFixed(1)}% of total visitors
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Target className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.leads}</div>
            <p className="text-xs text-muted-foreground">Generated this period</p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Card (if applicable) */}
      {data.revenue && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue Generated</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">${data.revenue.toLocaleString()}</div>
            <div className="flex items-center mt-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Revenue per visitor: ${(data.revenue / data.totalVisitors).toFixed(2)}
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Metrics */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Visitor Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.3}
                    name="Visitors"
                  />
                  <Area
                    type="monotone"
                    dataKey="conversions"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.3}
                    name="Conversions"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key Performance Indicators</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Bounce Rate</span>
                <span className="text-sm text-muted-foreground">{data.bounceRate}%</span>
              </div>
              <Progress value={data.bounceRate} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {data.bounceRate < 40 ? "Excellent" : data.bounceRate < 60 ? "Good" : "Needs improvement"}
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Conversion Rate</span>
                <span className="text-sm text-muted-foreground">{data.conversionRate}%</span>
              </div>
              <Progress value={data.conversionRate * 10} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {data.conversionRate > 3 ? "Above average" : "Room for improvement"}
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Session Duration</span>
                <span className="text-sm text-muted-foreground">{formatDuration(data.avgSessionDuration)}</span>
              </div>
              <Progress value={(data.avgSessionDuration / 300) * 100} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {data.avgSessionDuration > 180 ? "Great engagement" : "Consider improving content"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Comparison with Previous Period */}
      <Card>
        <CardHeader>
          <CardTitle>Period Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Visitors</p>
                <p className="text-2xl font-bold">{data.totalVisitors.toLocaleString()}</p>
              </div>
              <div className="flex items-center text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">+{data.previousPeriodComparison.visitors}%</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Page Views</p>
                <p className="text-2xl font-bold">{data.pageViews.toLocaleString()}</p>
              </div>
              <div className="flex items-center text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">+{data.previousPeriodComparison.pageViews}%</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Conversions</p>
                <p className="text-2xl font-bold">{Math.floor(data.totalVisitors * (data.conversionRate / 100))}</p>
              </div>
              <div className="flex items-center text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">+{data.previousPeriodComparison.conversions}%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
