"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Crown, Shield, Edit, Eye, Mail, UserX, Settings, Users } from "lucide-react"
import type { TeamMember } from "@/lib/types/collaboration"

interface TeamMembersPanelProps {
  members: TeamMember[]
  currentUserId: string
  onMemberUpdate: (memberId: string, updates: Partial<TeamMember>) => void
}

export function TeamMembersPanel({ members, currentUserId, onMemberUpdate }: TeamMembersPanelProps) {
  const [selectedMember, setSelectedMember] = useState<string | null>(null)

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

  const getRoleDescription = (role: string) => {
    switch (role) {
      case "owner":
        return "Full access to all features and settings"
      case "admin":
        return "Manage team members and most settings"
      case "editor":
        return "Edit websites and content"
      case "viewer":
        return "View-only access to websites"
      default:
        return ""
    }
  }

  const canManageMember = (member: TeamMember) => {
    const currentUser = members.find((m) => m.id === currentUserId)
    if (!currentUser) return false

    // Owner can manage everyone except themselves
    if (currentUser.role === "owner" && member.id !== currentUserId) return true

    // Admin can manage editors and viewers
    if (currentUser.role === "admin" && ["editor", "viewer"].includes(member.role)) return true

    return false
  }

  const handleRoleChange = (memberId: string, newRole: TeamMember["role"]) => {
    onMemberUpdate(memberId, { role: newRole })
  }

  const handleStatusChange = (memberId: string, newStatus: TeamMember["status"]) => {
    onMemberUpdate(memberId, { status: newStatus })
  }

  const handleResendInvite = async (memberId: string) => {
    try {
      // API call to resend invitation
      console.log("Resending invite to member:", memberId)
    } catch (error) {
      console.error("Failed to resend invite:", error)
    }
  }

  const handleRemoveMember = async (memberId: string) => {
    if (confirm("Are you sure you want to remove this team member?")) {
      try {
        // API call to remove member
        console.log("Removing member:", memberId)
      } catch (error) {
        console.error("Failed to remove member:", error)
      }
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4">
        {members.map((member) => (
          <Card key={member.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                    <AvatarFallback>
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{member.name}</h3>
                      {getRoleIcon(member.role)}
                      <Badge variant="secondary" className={getStatusColor(member.status)}>
                        {member.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                    <p className="text-xs text-muted-foreground">{getRoleDescription(member.role)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="text-right text-sm text-muted-foreground">
                    <p>Joined {new Date(member.joinedAt).toLocaleDateString()}</p>
                    <p>Last active {new Date(member.lastActive).toLocaleDateString()}</p>
                  </div>

                  {canManageMember(member) && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedMember(member.id)}>
                          <Settings className="mr-2 h-4 w-4" />
                          Manage Permissions
                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem onClick={() => handleRoleChange(member.id, "admin")}>
                          <Shield className="mr-2 h-4 w-4" />
                          Make Admin
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleRoleChange(member.id, "editor")}>
                          <Edit className="mr-2 h-4 w-4" />
                          Make Editor
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleRoleChange(member.id, "viewer")}>
                          <Eye className="mr-2 h-4 w-4" />
                          Make Viewer
                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        {member.status === "pending" && (
                          <DropdownMenuItem onClick={() => handleResendInvite(member.id)}>
                            <Mail className="mr-2 h-4 w-4" />
                            Resend Invite
                          </DropdownMenuItem>
                        )}

                        <DropdownMenuItem onClick={() => handleRemoveMember(member.id)} className="text-red-600">
                          <UserX className="mr-2 h-4 w-4" />
                          Remove Member
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {members.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No team members yet</h3>
            <p className="text-muted-foreground mb-4">
              Invite team members to start collaborating on websites together.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
