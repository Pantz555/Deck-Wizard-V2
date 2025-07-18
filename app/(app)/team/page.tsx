"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TeamMembersPanel } from "@/components/collaboration/team-members-panel"
import { TeamSettingsPanel } from "@/components/collaboration/team-settings-panel"
import { ActivityLogPanel } from "@/components/collaboration/activity-log-panel"
import { InviteMemberModal } from "@/components/collaboration/invite-member-modal"
import { TeamAnalytics } from "@/components/collaboration/team-analytics"
import { Users, Settings, Activity, UserPlus, Crown, Shield, Edit, Eye } from "lucide-react"
import type { Team } from "@/lib/types/collaboration"

export default function TeamPage() {
  const [team, setTeam] = useState<Team | null>(null)
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTeamData()
  }, [])

  const loadTeamData = async () => {
    try {
      // Simulate API call - replace with actual API
      const mockTeam: Team = {
        id: "team-1",
        name: "Design Studio Pro",
        description: "Creative agency specializing in modern web design",
        plan: "professional",
        createdAt: "2024-01-15T10:00:00Z",
        ownerId: "user-1",
        members: [
          {
            id: "user-1",
            email: "sarah@designstudio.com",
            name: "Sarah Johnson",
            role: "owner",
            status: "active",
            joinedAt: "2024-01-15T10:00:00Z",
            lastActive: "2024-01-20T15:30:00Z",
            permissions: [],
          },
          {
            id: "user-2",
            email: "mike@designstudio.com",
            name: "Mike Chen",
            role: "admin",
            status: "active",
            joinedAt: "2024-01-16T09:00:00Z",
            lastActive: "2024-01-20T14:45:00Z",
            permissions: [],
          },
          {
            id: "user-3",
            email: "emma@designstudio.com",
            name: "Emma Davis",
            role: "editor",
            status: "active",
            joinedAt: "2024-01-18T11:00:00Z",
            lastActive: "2024-01-20T16:20:00Z",
            permissions: [],
          },
          {
            id: "user-4",
            email: "client@coffeeshop.com",
            name: "Alex Rivera",
            role: "viewer",
            status: "pending",
            joinedAt: "2024-01-20T08:00:00Z",
            lastActive: "2024-01-20T08:00:00Z",
            permissions: [],
          },
        ],
        settings: {
          allowGuestAccess: true,
          requireApprovalForPublishing: true,
          enableComments: true,
          enableVersionHistory: true,
          clientPortalEnabled: true,
          brandingEnabled: true,
        },
      }
      setTeam(mockTeam)
    } catch (error) {
      console.error("Failed to load team data:", error)
    } finally {
      setLoading(false)
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "owner":
        return <Crown className="h-4 w-4 text-yellow-500" />
      case "admin":
        return <Shield className="h-4 w-4 text-blue-500" />
      case "editor":
        return <Edit className="h-4 w-4 text-green-500" />
      case "viewer":
        return <Eye className="h-4 w-4 text-gray-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-600 bg-green-100"
      case "pending":
        return "text-yellow-600 bg-yellow-100"
      case "inactive":
        return "text-gray-600 bg-gray-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-spark-purple"></div>
      </div>
    )
  }

  if (!team) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Team Not Found</h2>
        <p className="text-muted-foreground">Unable to load team information.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-charcoal">{team.name}</h1>
          <p className="text-muted-foreground">{team.description}</p>
        </div>
        <Button onClick={() => setIsInviteModalOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" />
          Invite Member
        </Button>
      </div>

      {/* Team Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{team.members.length}</div>
            <p className="text-xs text-muted-foreground">
              {team.members.filter((m) => m.status === "active").length} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{team.plan}</div>
            <p className="text-xs text-muted-foreground">Current subscription</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Websites in progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Sites published</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="members" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="members">
            <Users className="mr-2 h-4 w-4" />
            Members
          </TabsTrigger>
          <TabsTrigger value="activity">
            <Activity className="mr-2 h-4 w-4" />
            Activity
          </TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-4">
          <TeamMembersPanel
            members={team.members}
            currentUserId="user-1"
            onMemberUpdate={(memberId, updates) => {
              setTeam((prev) =>
                prev
                  ? {
                      ...prev,
                      members: prev.members.map((m) => (m.id === memberId ? { ...m, ...updates } : m)),
                    }
                  : null,
              )
            }}
          />
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <ActivityLogPanel teamId={team.id} />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <TeamAnalytics teamId={team.id} />
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <TeamSettingsPanel
            settings={team.settings}
            onSettingsUpdate={(updates) => {
              setTeam((prev) =>
                prev
                  ? {
                      ...prev,
                      settings: { ...prev.settings, ...updates },
                    }
                  : null,
              )
            }}
          />
        </TabsContent>
      </Tabs>

      <InviteMemberModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        teamId={team.id}
        onMemberInvited={(member) => {
          setTeam((prev) =>
            prev
              ? {
                  ...prev,
                  members: [...prev.members, member],
                }
              : null,
          )
        }}
      />
    </div>
  )
}
