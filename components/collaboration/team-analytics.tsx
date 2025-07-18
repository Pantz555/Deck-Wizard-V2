"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Globe, Activity, TrendingUp, Target, Download } from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface TeamAnalyticsProps {
  teamId: string
}

export function TeamAnalytics({ teamId }: TeamAnalyticsProps) {
  const [timeRange, setTimeRange] = useState("30d")
  const [loading, setLoading] = useState(true)
  const [analytics, setAnalytics] = useState<any>(null)

  useEffect(() => {
    loadAnalytics()
  }, [teamId, timeRange])

  const loadAnalytics = async () => {
    setLoading(true)
    try {
      // Simulate API call - replace with actual API
      const mockAnalytics = {
        overview: {
          totalWebsites: 12,
          activeProjects: 8,
          teamMembers: 4,
          totalViews: 45230,
          publishedThisMonth: 3,
          avgCollaborationTime: "2.5 hours",
        },
        collaboration: {
          totalEdits: 156,
          comments: 43,
          approvals: 12,
          activeCollaborators: 3,
        },
        productivity: [
          { date: "2024-01-14", edits: 12, comments: 3, publishes: 1 },
          { date: "2024-01-15", edits: 18, comments: 5, publishes: 0 },
          { date: "2024-01-16", edits: 15, comments: 2, publishes: 2 },
          { date: "2024-01-17", edits: 22, comments: 7, publishes: 0 },
          { date: "2024-01-18", edits: 19, comments: 4, publishes: 1 },
          { date: "2024-01-19", edits: 25, comments: 6, publishes: 0 },
          { date: "2024-01-20", edits: 20, comments: 8, publishes: 2 },
        ],
        memberActivity: [
          { name: "Sarah Johnson", edits: 45, comments: 12, role: "Owner" },
          { name: "Mike Chen", edits: 38, comments: 15, role: "Admin" },
          { name: "Emma Davis", edits: 32, comments: 8, role: "Editor" },
          { name: "Alex Rivera", edits: 5, comments: 2, role: "Viewer" },
        ],
        websitePerformance: [
          { name: "Coffee Shop Pro", views: 12500, collaborators: 3, status: "Published" },
          { name: "Portfolio Site", views: 8200, collaborators: 2, status: "Draft" },
          { name: "Restaurant Menu", views: 15600, collaborators: 4, status: "Published" },
          { name: "Agency Landing", views: 6800, collaborators: 2, status: "Review" },
        ],
        timeDistribution: [
          { name: "Content Editing", value: 45, color: "#8B5CF6" },
          { name: "Design Changes", value: 30, color: "#06B6D4" },
          { name: "Reviews & Comments", value: 15, color: "#10B981" },
          { name: "Publishing", value: 10, color: "#F59E0B" },
        ],
      }
      setAnalytics(mockAnalytics)
    } catch (error) {
      console.error("Failed to load analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-spark-purple"></div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold mb-2">Analytics Unavailable</h3>
        <p className="text-muted-foreground">Unable to load team analytics data.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Time Range Selector */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Team Analytics</h2>
          <p className="text-muted-foreground">Insights into your team's collaboration and productivity</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Globe className="mr-2 h-4 w-4" />
              Total Websites
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.overview.totalWebsites}</div>
            <p className="text-xs text-muted-foreground">{analytics.overview.activeProjects} active projects</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Users className="mr-2 h-4 w-4" />
              Team Members
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.overview.teamMembers}</div>
            <p className="text-xs text-muted-foreground">{analytics.collaboration.activeCollaborators} active today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingUp className="mr-2 h-4 w-4" />
              Total Views
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.overview.totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all websites</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Target className="mr-2 h-4 w-4" />
              Published This Month
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.overview.publishedThisMonth}</div>
            <p className="text-xs text-muted-foreground">Websites launched</p>
          </CardContent>
        </Card>
      </div>

      {/* Collaboration Activity Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Activity className="mr-2 h-5 w-5" />
            Team Activity Over Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.productivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                  }
                />
                <YAxis />
                <Tooltip labelFormatter={(value) => new Date(value).toLocaleDateString()} />
                <Area
                  type="monotone"
                  dataKey="edits"
                  stackId="1"
                  stroke="#8B5CF6"
                  fill="#8B5CF6"
                  fillOpacity={0.6}
                  name="Edits"
                />
                <Area
                  type="monotone"
                  dataKey="comments"
                  stackId="1"
                  stroke="#06B6D4"
                  fill="#06B6D4"
                  fillOpacity={0.6}
                  name="Comments"
                />
                <Area
                  type="monotone"
                  dataKey="publishes"
                  stackId="1"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.6}
                  name="Publishes"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Member Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Member Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.memberActivity.map((member: any, index: number) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-spark-purple/10 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-spark-purple">
                        {member.name
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <Badge variant="secondary" className="text-xs">
                        {member.role}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-medium">{member.edits} edits</p>
                    <p className="text-muted-foreground">{member.comments} comments</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Time Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Time Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.timeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {analytics.timeDistribution.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {analytics.timeDistribution.map((item: any, index: number) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs">{item.name}</span>
                  <span className="text-xs font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Website Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Website Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analytics.websitePerformance.map((website: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-spark-purple to-blue-500 rounded-lg flex items-center justify-center">
                    <Globe className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">{website.name}</p>
                    <p className="text-sm text-muted-foreground">{website.collaborators} collaborators</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-medium">{website.views.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">views</p>
                  </div>
                  <Badge
                    variant={website.status === "Published" ? "default" : "secondary"}
                    className={
                      website.status === "Published"
                        ? "bg-green-100 text-green-800"
                        : website.status === "Review"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                    }
                  >
                    {website.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
