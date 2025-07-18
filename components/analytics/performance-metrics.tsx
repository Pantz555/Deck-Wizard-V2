"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { PerformanceMetrics as PerformanceMetricsType } from "@/lib/types/analytics"
import { Gauge, Smartphone, Search, Eye, TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react"

interface PerformanceMetricsProps {
  data: PerformanceMetricsType
}

export function PerformanceMetrics({ data }: PerformanceMetricsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreBadge = (score: number) => {
    if (score >= 90)
      return { variant: "default" as const, label: "Excellent", className: "bg-green-100 text-green-800" }
    if (score >= 70) return { variant: "secondary" as const, label: "Good", className: "bg-yellow-100 text-yellow-800" }
    return { variant: "destructive" as const, label: "Needs Work", className: "bg-red-100 text-red-800" }
  }

  const getWebVitalStatus = (metric: string, value: number) => {
    const thresholds = {
      lcp: { good: 2.5, poor: 4.0 }, // seconds
      fid: { good: 100, poor: 300 }, // milliseconds
      cls: { good: 0.1, poor: 0.25 }, // score
    }

    const threshold = thresholds[metric as keyof typeof thresholds]
    if (!threshold) return "unknown"

    if (value <= threshold.good) return "good"
    if (value <= threshold.poor) return "needs-improvement"
    return "poor"
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "needs-improvement":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "poor":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Performance Scores */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Page Speed</CardTitle>
            <Gauge className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${getScoreColor(data.pageSpeed)}`}>{data.pageSpeed}</div>
            <div className="mt-2">
              <Progress value={data.pageSpeed} className="h-2" />
            </div>
            <Badge className={getScoreBadge(data.pageSpeed).className}>{getScoreBadge(data.pageSpeed).label}</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mobile Score</CardTitle>
            <Smartphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${getScoreColor(data.mobileScore)}`}>{data.mobileScore}</div>
            <div className="mt-2">
              <Progress value={data.mobileScore} className="h-2" />
            </div>
            <Badge className={getScoreBadge(data.mobileScore).className}>{getScoreBadge(data.mobileScore).label}</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SEO Score</CardTitle>
            <Search className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${getScoreColor(data.seoScore)}`}>{data.seoScore}</div>
            <div className="mt-2">
              <Progress value={data.seoScore} className="h-2" />
            </div>
            <Badge className={getScoreBadge(data.seoScore).className}>{getScoreBadge(data.seoScore).label}</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accessibility</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${getScoreColor(data.accessibilityScore)}`}>
              {data.accessibilityScore}
            </div>
            <div className="mt-2">
              <Progress value={data.accessibilityScore} className="h-2" />
            </div>
            <Badge className={getScoreBadge(data.accessibilityScore).className}>
              {getScoreBadge(data.accessibilityScore).label}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Core Web Vitals */}
      <Card>
        <CardHeader>
          <CardTitle>Core Web Vitals</CardTitle>
          <p className="text-sm text-muted-foreground">Key metrics that measure real-world user experience</p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Largest Contentful Paint</h4>
                {getStatusIcon(getWebVitalStatus("lcp", data.coreWebVitals.lcp))}
              </div>
              <div className="text-2xl font-bold">{data.coreWebVitals.lcp}s</div>
              <p className="text-sm text-muted-foreground">Time to render the largest content element</p>
              <div className="mt-2">
                <Progress value={Math.min((data.coreWebVitals.lcp / 4) * 100, 100)} className="h-2" />
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">First Input Delay</h4>
                {getStatusIcon(getWebVitalStatus("fid", data.coreWebVitals.fid))}
              </div>
              <div className="text-2xl font-bold">{data.coreWebVitals.fid}ms</div>
              <p className="text-sm text-muted-foreground">Time from first interaction to browser response</p>
              <div className="mt-2">
                <Progress value={Math.min((data.coreWebVitals.fid / 300) * 100, 100)} className="h-2" />
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Cumulative Layout Shift</h4>
                {getStatusIcon(getWebVitalStatus("cls", data.coreWebVitals.cls))}
              </div>
              <div className="text-2xl font-bold">{data.coreWebVitals.cls}</div>
              <p className="text-sm text-muted-foreground">Measure of visual stability during page load</p>
              <div className="mt-2">
                <Progress value={Math.min((data.coreWebVitals.cls / 0.25) * 100, 100)} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search Rankings */}
      <Card>
        <CardHeader>
          <CardTitle>Search Engine Rankings</CardTitle>
          <p className="text-sm text-muted-foreground">Your website's position for important keywords</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.searchRankings.map((ranking) => (
              <div key={ranking.keyword} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{ranking.keyword}</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-sm text-muted-foreground">
                      Search Volume: {ranking.searchVolume.toLocaleString()}/month
                    </span>
                    <Badge variant="outline">Difficulty: {ranking.difficulty}%</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">#{ranking.position}</div>
                    <div className="text-xs text-muted-foreground">Current</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {ranking.position < ranking.previousPosition ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : ranking.position > ranking.previousPosition ? (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    ) : null}
                    <span className="text-sm text-muted-foreground">
                      {ranking.position < ranking.previousPosition ? "+" : ""}
                      {ranking.previousPosition - ranking.position}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.pageSpeed < 90 && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-yellow-800">Improve Page Speed</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      Your page speed score is {data.pageSpeed}. Consider optimizing images, minifying CSS/JS, and
                      enabling compression.
                    </p>
                    <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                      View Optimization Guide
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {data.mobileScore < 85 && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Smartphone className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-blue-800">Optimize for Mobile</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      Your mobile score is {data.mobileScore}. Focus on mobile-first design and touch-friendly
                      interfaces.
                    </p>
                    <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                      Mobile Optimization Tips
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {data.seoScore < 85 && (
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Search className="h-5 w-5 text-purple-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium text-purple-800">Enhance SEO</h4>
                    <p className="text-sm text-purple-700 mt-1">
                      Your SEO score is {data.seoScore}. Improve meta descriptions, add structured data, and optimize
                      content.
                    </p>
                    <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                      SEO Improvement Guide
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
