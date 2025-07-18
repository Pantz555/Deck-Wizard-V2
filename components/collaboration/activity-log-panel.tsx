"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Activity, Edit, Globe, Settings, Users, FileText, Search, Calendar } from "lucide-react"
import type { ActivityLog } from "@/lib/types/collaboration"

interface ActivityLogPanelProps {
  teamId: string
}

export function ActivityLogPanel({ teamId }: ActivityLogPanelProps) {
  const [activities, setActivities] = useState<ActivityLog[]>([])
  const [filteredActivities, setFilteredActivities] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterUser, setFilterUser] = useState("all")

  useEffect(() => {
    loadActivityLog()
  }, [teamId])

  useEffect(() => {
    filterActivities()
  }, [activities, searchTerm, filterType, filterUser])

  const loadActivityLog = async () => {
    try {
      // Simulate API call - replace with actual API
      const mockActivities: ActivityLog[] = [
        {
          id: "1",
          userId: "user-1",
          userName: "Sarah Johnson",
          userAvatar: "/placeholder.svg?height=32&width=32",
          action: "published website",
          resource: "website",
          resourceId: "site-1",
          details: { websiteName: "Coffee Shop Pro", domain: "coffeeshop.spark.com" },
          timestamp: "2024-01-20T16:30:00Z",
        },
        {
          id: "2",
          userId: "user-2",
          userName: "Mike Chen",
          action: "edited hero section",
          resource: "content",
          resourceId: "site-1",
          details: { websiteName: "Coffee Shop Pro", section: "hero" },
          timestamp: "2024-01-20T15:45:00Z",
        },
        {
          id: "3",
          userId: "user-3",
          userName: "Emma Davis",
          action: "added comment",
          resource: "comment",
          resourceId: "comment-1",
          details: { websiteName: "Coffee Shop Pro", comment: "Love the new color scheme!" },
          timestamp: "2024-01-20T14:20:00Z",
        },
        {
          id: "4",
          userId: "user-1",
          userName: "Sarah Johnson",
          action: "invited team member",
          resource: "team",
          resourceId: "user-4",
          details: { invitedEmail: "client@coffeeshop.com", role: "viewer" },
          timestamp: "2024-01-20T13:15:00Z",
        },
        {
          id: "5",
          userId: "user-2",
          userName: "Mike Chen",
          action: "updated team settings",
          resource: "settings",
          resourceId: "team-1",
          details: { setting: "requireApprovalForPublishing", value: true },
          timestamp: "2024-01-20T12:00:00Z",
        },
      ]
      setActivities(mockActivities)
    } catch (error) {
      console.error("Failed to load activity log:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterActivities = () => {
    let filtered = activities

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (activity) =>
          activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
          activity.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          JSON.stringify(activity.details).toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Type filter
    if (filterType !== "all") {
      filtered = filtered.filter((activity) => activity.resource === filterType)
    }

    // User filter
    if (filterUser !== "all") {
      filtered = filtered.filter((activity) => activity.userId === filterUser)
    }

    setFilteredActivities(filtered)
  }

  const getActivityIcon = (resource: string, action: string) => {
    switch (resource) {
      case "website":
        return action.includes("publish") ? <Globe className="h-4 w-4" /> : <FileText className="h-4 w-4" />
      case "content":
        return <Edit className="h-4 w-4" />
      case "comment":
        return <Activity className="h-4 w-4" />
      case "team":
        return <Users className="h-4 w-4" />
      case "settings":
        return <Settings className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  const getActivityColor = (resource: string) => {
    switch (resource) {
      case "website":
        return "text-blue-600 bg-blue-100"
      case "content":
        return "text-green-600 bg-green-100"
      case "comment":
        return "text-purple-600 bg-purple-100"
      case "team":
        return "text-orange-600 bg-orange-100"
      case "settings":
        return "text-gray-600 bg-gray-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60)
      return `${diffInMinutes} minutes ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  const uniqueUsers = Array.from(new Set(activities.map((a) => a.userId)))
    .map((userId) => activities.find((a) => a.userId === userId))
    .filter(Boolean)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-spark-purple"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Activity Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search activities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Activities</SelectItem>
                <SelectItem value="website">Website</SelectItem>
                <SelectItem value="content">Content</SelectItem>
                <SelectItem value="comment">Comments</SelectItem>
                <SelectItem value="team">Team</SelectItem>
                <SelectItem value="settings">Settings</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterUser} onValueChange={setFilterUser}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Filter by user" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                {uniqueUsers.map((user) => (
                  <SelectItem key={user!.userId} value={user!.userId}>
                    {user!.userName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Activity List */}
      <div className="space-y-3">
        {filteredActivities.map((activity) => (
          <Card key={activity.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={activity.userAvatar || "/placeholder.svg"} alt={activity.userName} />
                  <AvatarFallback>
                    {activity.userName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium">{activity.userName}</span>
                    <span className="text-muted-foreground">{activity.action}</span>
                    <Badge variant="secondary" className={getActivityColor(activity.resource)}>
                      <div className="flex items-center space-x-1">
                        {getActivityIcon(activity.resource, activity.action)}
                        <span className="capitalize">{activity.resource}</span>
                      </div>
                    </Badge>
                  </div>

                  {activity.details && (
                    <div className="text-sm text-muted-foreground mb-2">
                      {activity.resource === "website" && activity.details.websiteName && (
                        <span>Website: {activity.details.websiteName}</span>
                      )}
                      {activity.resource === "content" && activity.details.section && (
                        <span>Section: {activity.details.section}</span>
                      )}
                      {activity.resource === "comment" && activity.details.comment && (
                        <span>"{activity.details.comment}"</span>
                      )}
                      {activity.resource === "team" && activity.details.invitedEmail && (
                        <span>
                          Invited: {activity.details.invitedEmail} as {activity.details.role}
                        </span>
                      )}
                      {activity.resource === "settings" && activity.details.setting && (
                        <span>Changed: {activity.details.setting}</span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{formatTimestamp(activity.timestamp)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredActivities.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Activity className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No activities found</h3>
              <p className="text-muted-foreground">
                {searchTerm || filterType !== "all" || filterUser !== "all"
                  ? "Try adjusting your filters to see more activities."
                  : "Team activities will appear here as members collaborate on websites."}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
