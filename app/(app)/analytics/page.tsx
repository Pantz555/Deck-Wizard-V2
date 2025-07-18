"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnalyticsEngine } from "@/lib/analytics-engine"
import { OverviewDashboard } from "@/components/analytics/overview-dashboard"
import { TrafficAnalytics } from "@/components/analytics/traffic-analytics"
import { PerformanceMetrics } from "@/components/analytics/performance-metrics"
import { EngagementAnalytics } from "@/components/analytics/engagement-analytics"
import { ConversionAnalytics } from "@/components/analytics/conversion-analytics"
import { IndustryInsights } from "@/components/analytics/industry-insights"
import { RealTimeMonitor } from "@/components/analytics/real-time-monitor"
import { ActionableRecommendations } from "@/components/analytics/actionable-recommendations"
import { ReportingTools } from "@/components/analytics/reporting-tools"
import { AlertsPanel } from "@/components/analytics/alerts-panel"
import type { AnalyticsData, ActionableRecommendation } from "@/lib/types/analytics"
import { TrendingUp, Users, Eye, MousePointerClick, Target, Download, RefreshCw } from "lucide-react"

type TimeRange = "7d" | "30d" | "90d" | "12m"

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("30d")
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [recommendations, setRecommendations] = useState<ActionableRecommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Initialize analytics engine
  const analyticsEngine = AnalyticsEngine.getInstance("website-123", "coffee_shop")

  useEffect(() => {
    loadAnalyticsData()
    loadRecommendations()
  }, [timeRange])

  const loadAnalyticsData = async () => {
    setLoading(true)
    try {
      const data = await analyticsEngine.getAnalyticsData(timeRange)
      setAnalyticsData(data)
    } catch (error) {
      console.error("Failed to load analytics data:", error)
    } finally {
      setLoading(false)
    }
  }

  const loadRecommendations = async () => {
    try {
      const recs = await analyticsEngine.getActionableRecommendations()
      setRecommendations(recs)
    } catch (error) {
      console.error("Failed to load recommendations:", error)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await loadAnalyticsData()
    setRefreshing(false)
  }

  const handleExport = async (format: "csv" | "pdf" | "json") => {
    try {
      const blob = await analyticsEngine.exportAnalyticsData(format, timeRange)
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `analytics-report-${timeRange}.${format}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Failed to export data:", error)
    }
  }

  if (loading || !analyticsData) {
    return (
      <div className="p-4 md:p-6 space-y-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-purple-600" />
            <p className="text-lg font-medium">Loading your analytics...</p>
            <p className="text-sm text-muted-foreground">Gathering insights from your website data</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive insights for your website performance</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Select value={timeRange} onValueChange={(value: TimeRange) => setTimeRange(value)}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="12m">Last 12 months</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 bg-transparent"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>

          <Button variant="outline" onClick={() => handleExport("pdf")} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.overview.totalVisitors.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />+{analyticsData.overview.previousPeriodComparison.visitors}% from
              last period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Page Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.overview.pageViews.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />+{analyticsData.overview.previousPeriodComparison.pageViews}% from
              last period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.overview.conversionRate}%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />+{analyticsData.overview.previousPeriodComparison.conversions}%
              from last period
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Session</CardTitle>
            <MousePointerClick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.floor(analyticsData.overview.avgSessionDuration / 60)}m{" "}
              {analyticsData.overview.avgSessionDuration % 60}s
            </div>
            <div className="text-xs text-muted-foreground">Bounce rate: {analyticsData.overview.bounceRate}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Panel */}
      {analyticsData.realTime.alertsAndNotifications.length > 0 && (
        <AlertsPanel alerts={analyticsData.realTime.alertsAndNotifications} />
      )}

      {/* Main Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-7">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="traffic">Traffic</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="conversions">Conversions</TabsTrigger>
          <TabsTrigger value="industry">Industry</TabsTrigger>
          <TabsTrigger value="realtime">Real-time</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <OverviewDashboard data={analyticsData.overview} />
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6">
          <TrafficAnalytics data={analyticsData.traffic} />
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <PerformanceMetrics data={analyticsData.performance} />
        </TabsContent>

        <TabsContent value="engagement" className="space-y-6">
          <EngagementAnalytics data={analyticsData.engagement} />
        </TabsContent>

        <TabsContent value="conversions" className="space-y-6">
          <ConversionAnalytics data={analyticsData.conversions} />
        </TabsContent>

        <TabsContent value="industry" className="space-y-6">
          <IndustryInsights data={analyticsData.industrySpecific} />
        </TabsContent>

        <TabsContent value="realtime" className="space-y-6">
          <RealTimeMonitor data={analyticsData.realTime} />
        </TabsContent>
      </Tabs>

      {/* Actionable Recommendations */}
      <ActionableRecommendations recommendations={recommendations} />

      {/* Reporting Tools */}
      <ReportingTools onExport={handleExport} />
    </div>
  )
}
