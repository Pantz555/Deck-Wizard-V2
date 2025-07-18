"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"
import type { TrafficAnalytics as TrafficAnalyticsType } from "@/lib/types/analytics"
import { Globe, Smartphone, Monitor, Tablet, TrendingUp, TrendingDown, Minus } from "lucide-react"

interface TrafficAnalyticsProps {
  data: TrafficAnalyticsType
}

const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"]

export function TrafficAnalytics({ data }: TrafficAnalyticsProps) {
  const getTrendIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-600" />
      case "down":
        return <TrendingDown className="h-3 w-3 text-red-600" />
      case "stable":
        return <Minus className="h-3 w-3 text-gray-600" />
    }
  }

  const getDeviceIcon = (device: string) => {
    switch (device) {
      case "mobile":
        return <Smartphone className="h-4 w-4" />
      case "desktop":
        return <Monitor className="h-4 w-4" />
      case "tablet":
        return <Tablet className="h-4 w-4" />
      default:
        return <Monitor className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Traffic Sources */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.sources}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="percentage"
                  >
                    {data.sources.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Source Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.sources.map((source, index) => (
                <div key={source.source} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <div>
                      <p className="font-medium">{source.source}</p>
                      <p className="text-sm text-muted-foreground">{source.visitors.toLocaleString()} visitors</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{source.conversionRate}% CVR</Badge>
                    {getTrendIcon(source.trend)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Geographic Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Geographic Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.geographic.map((geo) => (
              <div key={geo.country} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{geo.country}</h4>
                  <Badge variant="outline">{geo.percentage}%</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Visitors:</span>
                    <span className="font-medium">{geo.visitors.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Avg. Session:</span>
                    <span className="font-medium">
                      {Math.floor(geo.avgSessionDuration / 60)}m {geo.avgSessionDuration % 60}s
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Bounce Rate:</span>
                    <span className="font-medium">{geo.bounceRate}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Device Analytics */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Device Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.devices.map((device) => (
                <div key={device.device} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getDeviceIcon(device.device)}
                      <span className="font-medium capitalize">{device.device}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {device.visitors.toLocaleString()} ({device.percentage}%)
                      </span>
                      <Badge variant="secondary">{device.conversionRate}% CVR</Badge>
                    </div>
                  </div>
                  <Progress value={device.percentage} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    Avg. session: {Math.floor(device.avgSessionDuration / 60)}m {device.avgSessionDuration % 60}s
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Browser Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.browsers}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="browser" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="visitors" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Referrers */}
      <Card>
        <CardHeader>
          <CardTitle>Top Referrers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.referrers.map((referrer) => (
              <div key={referrer.domain} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{referrer.domain}</p>
                  <p className="text-sm text-muted-foreground">{referrer.visitors.toLocaleString()} visitors</p>
                </div>
                <Badge variant="secondary">{referrer.conversionRate}% CVR</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Traffic Patterns */}
      <Card>
        <CardHeader>
          <CardTitle>Traffic Patterns</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {data.timePatterns.map((pattern) => (
              <div key={`${pattern.day}-${pattern.hour}`} className="text-center p-3 border rounded-lg">
                <p className="font-medium">{pattern.day}</p>
                <p className="text-sm text-muted-foreground">{pattern.hour}:00</p>
                <p className="text-lg font-bold text-purple-600">{pattern.visitors}</p>
                <p className="text-xs text-muted-foreground">visitors</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
