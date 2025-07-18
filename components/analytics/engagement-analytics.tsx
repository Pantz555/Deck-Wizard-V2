"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { EngagementMetrics } from "@/lib/types/analytics"
import { Clock, MousePointerClick, Share2, Eye, ExternalLink, ArrowDown } from "lucide-react"

interface EngagementAnalyticsProps {
  data: EngagementMetrics
}

export function EngagementAnalytics({ data }: EngagementAnalyticsProps) {
  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const getEngagementLevel = (timeOnPage: number) => {
    if (timeOnPage > 180) return { level: "High", color: "text-green-600", bgColor: "bg-green-100" }
    if (timeOnPage > 90) return { level: "Medium", color: "text-yellow-600", bgColor: "bg-yellow-100" }
    return { level: "Low", color: "text-red-600", bgColor: "bg-red-100" }
  }

  return (
    <div className="space-y-6">
      {/* Engagement Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Time on Site</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDuration(data.avgTimeOnSite)}</div>
            <p className="text-xs text-muted-foreground">
              {data.avgTimeOnSite > 180
                ? "Excellent engagement"
                : data.avgTimeOnSite > 90
                  ? "Good engagement"
                  : "Room for improvement"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pages per Session</CardTitle>
            <MousePointerClick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.pagesPerSession}</div>
            <p className="text-xs text-muted-foreground">
              {data.pagesPerSession > 3
                ? "Great exploration"
                : data.pagesPerSession > 2
                  ? "Good navigation"
                  : "Single page focus"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scroll Depth</CardTitle>
            <ArrowDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.scrollDepth}%</div>
            <div className="mt-2">
              <Progress value={data.scrollDepth} className="h-2" />
            </div>
            <p className="text-xs text-muted-foreground">
              {data.scrollDepth > 70 ? "High content consumption" : "Consider improving content layout"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Popular Pages */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Most Popular Pages
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.popularPages.map((page, index) => {
              const engagement = getEngagementLevel(page.avgTimeOnPage)
              return (
                <div key={page.path} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-purple-600">#{index + 1}</span>
                        <h4 className="font-medium">{page.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{page.path}</p>
                    </div>
                    <Badge className={engagement.bgColor + " " + engagement.color}>{engagement.level} Engagement</Badge>
                  </div>

                  <div className="grid gap-4 md:grid-cols-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Page Views</p>
                      <p className="text-lg font-bold">{page.views.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Unique Views</p>
                      <p className="text-lg font-bold">{page.uniqueViews.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Avg. Time</p>
                      <p className="text-lg font-bold">{formatDuration(page.avgTimeOnPage)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Bounce Rate</p>
                      <p className="text-lg font-bold">{page.bounceRate}%</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Exit Pages Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ExternalLink className="h-5 w-5" />
            Exit Pages Analysis
          </CardTitle>
          <p className="text-sm text-muted-foreground">Pages where visitors most commonly leave your site</p>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.exitPages}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="path" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="exits" fill="#ef4444" name="Exits" />
                <Bar dataKey="exitRate" fill="#f97316" name="Exit Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Social Media Engagement */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Share2 className="h-5 w-5" />
              Social Media Shares
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.socialShares.map((social) => (
                <div key={social.platform} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{social.platform}</p>
                    <p className="text-sm text-muted-foreground">{social.shares} shares</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{social.engagement}</p>
                    <p className="text-xs text-muted-foreground">Engagement Rate</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Engagement Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-800">High Performing Content</h4>
                <p className="text-sm text-green-700 mt-1">
                  Your {data.popularPages[0]?.title || "homepage"} has excellent engagement with{" "}
                  {formatDuration(data.popularPages[0]?.avgTimeOnPage || 0)} average time on page.
                </p>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-medium text-yellow-800">Optimization Opportunity</h4>
                <p className="text-sm text-yellow-700 mt-1">
                  Consider improving your {data.exitPages[0]?.path || "contact page"} as it has a{" "}
                  {data.exitPages[0]?.exitRate || 0}% exit rate.
                </p>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-800">Social Media Impact</h4>
                <p className="text-sm text-blue-700 mt-1">
                  {data.socialShares.reduce((total, social) => total + social.shares, 0)} total social shares this
                  period, with Instagram leading engagement.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Heatmap Data Summary */}
      <Card>
        <CardHeader>
          <CardTitle>User Interaction Insights</CardTitle>
          <p className="text-sm text-muted-foreground">Summary of user click patterns and scroll behavior</p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {data.heatmapData.map((heatmap) => (
              <div key={heatmap.page} className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2">{heatmap.page}</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Clicks:</span>
                    <span className="font-medium">
                      {heatmap.clicks.reduce((total, click) => total + click.clicks, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Scroll Depth:</span>
                    <span className="font-medium">{heatmap.scrollDepth}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Hot Spots:</span>
                    <span className="font-medium">{heatmap.clicks.length} areas</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
