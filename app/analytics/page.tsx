"use client"

import { useState } from "react"
import { NavigationHeader } from "@/components/layout/navigation-header"
import { StatsGrid } from "@/components/analytics/stats-grid"
import { TrafficChart } from "@/components/analytics/traffic-chart"
import { SourceBreakdown } from "@/components/analytics/source-breakdown"
import { PopularPages } from "@/components/analytics/popular-pages"
import { GeoBreakdown } from "@/components/analytics/geo-breakdown"
import { ConversionFunnel } from "@/components/analytics/conversion-funnel"
import { AiInsights } from "@/components/analytics/ai-insights"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  timeSeriesData,
  statsData,
  popularPages,
  trafficSources,
  geoData,
  conversionFunnelData,
  aiInsights,
} from "@/data/analytics"

type TimeRange = "7d" | "30d" | "12m"

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("7d")

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <NavigationHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">An overview of your website's performance.</p>
          </div>
          <Tabs value={timeRange} onValueChange={(value) => setTimeRange(value as TimeRange)} className="mt-4 sm:mt-0">
            <TabsList>
              <TabsTrigger value="7d">7 Days</TabsTrigger>
              <TabsTrigger value="30d">30 Days</TabsTrigger>
              <TabsTrigger value="12m">12 Months</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <StatsGrid data={statsData[timeRange]} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2">
            <TrafficChart data={timeSeriesData[timeRange]} />
          </div>
          <div>
            <SourceBreakdown data={trafficSources} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <PopularPages data={popularPages} />
          <GeoBreakdown data={geoData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2">
            <ConversionFunnel data={conversionFunnelData} />
          </div>
          <div>
            <AiInsights data={aiInsights} />
          </div>
        </div>
      </main>
    </div>
  )
}
