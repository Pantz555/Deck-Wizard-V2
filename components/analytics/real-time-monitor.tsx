"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { RealTimeData } from "@/lib/types/analytics"
import { Users, Eye, TrendingUp, Activity, Bell, RefreshCw, Clock } from "lucide-react"

interface RealTimeMonitorProps {
  data: RealTimeData
}

export function RealTimeMonitor({ data: initialData }: RealTimeMonitorProps) {
  const [data, setData] = useState(initialData)
  const [isLive, setIsLive] = useState(true)

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return

    const interval = setInterval(() => {
      setData((prevData) => ({
        ...prevData,
        activeVisitors: Math.max(1, prevData.activeVisitors + Math.floor(Math.random() * 6) - 2),
        currentPageViews: prevData.currentPageViews.map((page) => ({
          ...page,
          visitors: Math.max(0, page.visitors + Math.floor(Math.random() * 3) - 1),
          timestamp: new Date(),
        })),
        recentActivity: [
          {
            type: "page_view",
            description: `New visitor from ${["Google", "Facebook", "Direct", "Twitter"][Math.floor(Math.random() * 4)]}`,
            timestamp: new Date(),
          },
          ...prevData.recentActivity.slice(0, 9),
        ],
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [isLive])

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - timestamp.getTime()) / 1000)

    if (diff < 60) return `${diff}s ago`
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    return `${Math.floor(diff / 3600)}h ago`
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "page_view":
        return <Eye className="h-4 w-4 text-blue-600" />
      case "conversion":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "social_share":
        return <Activity className="h-4 w-4 text-purple-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "success":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "warning":
        return <Bell className="h-4 w-4 text-yellow-600" />
      case "error":
        return <Bell className="h-4 w-4 text-red-600" />
      default:
        return <Bell className="h-4 w-4 text-blue-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Real-time Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${isLive ? "bg-green-500 animate-pulse" : "bg-gray-400"}`} />
          <span className="font-medium">{isLive ? "Live Monitoring" : "Paused"}</span>
        </div>
        <Button variant="outline" size="sm" onClick={() => setIsLive(!isLive)} className="flex items-center gap-2">
          <RefreshCw className={`h-4 w-4 ${isLive ? "animate-spin" : ""}`} />
          {isLive ? "Pause" : "Resume"}
        </Button>
      </div>

      {/* Active Visitors */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Visitors</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-600">{data.activeVisitors}</div>
          <p className="text-xs text-muted-foreground">Currently browsing your website</p>
        </CardContent>
      </Card>

      {/* Current Page Views */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Live Page Views
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.currentPageViews.map((page) => (
              <div key={page.path} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{page.path}</p>
                  <p className="text-sm text-muted-foreground">{formatTimeAgo(page.timestamp)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    {page.visitors} {page.visitors === 1 ? "visitor" : "visitors"}
                  </Badge>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Live Conversions */}
      {data.liveConversions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recent Conversions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.liveConversions.map((conversion, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <div>
                      <p className="font-medium">{conversion.type}</p>
                      <p className="text-sm text-muted-foreground">{formatTimeAgo(conversion.timestamp)}</p>
                    </div>
                  </div>
                  {conversion.value && <Badge className="bg-green-100 text-green-800">${conversion.value}</Badge>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Live Activity Feed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {data.recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg">
                {getActivityIcon(activity.type)}
                <div className="flex-1">
                  <p className="text-sm">{activity.description}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatTimeAgo(activity.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alerts and Notifications */}
      {data.alertsAndNotifications.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.alertsAndNotifications.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border ${
                    alert.type === "success"
                      ? "bg-green-50 border-green-200"
                      : alert.type === "warning"
                        ? "bg-yellow-50 border-yellow-200"
                        : alert.type === "error"
                          ? "bg-red-50 border-red-200"
                          : "bg-blue-50 border-blue-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <h4 className="font-medium">{alert.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">{formatTimeAgo(alert.timestamp)}</p>
                    </div>
                    {!alert.read && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Real-time Metrics Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Real-time Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-800">Traffic Spike</h4>
              <p className="text-sm text-blue-700 mt-1">
                You're experiencing {Math.floor(Math.random() * 30) + 10}% more traffic than usual for this time of day.
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-800">Conversion Activity</h4>
              <p className="text-sm text-green-700 mt-1">
                {data.liveConversions.length} conversions in the last hour - above your daily average.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
