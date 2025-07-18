"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CollaborativeEditor } from "@/components/collaboration/collaborative-editor"
import { ApprovalWorkflow } from "@/components/collaboration/approval-workflow"
import { ClientPortal } from "@/components/collaboration/client-portal"
import { VersionHistory } from "@/components/collaboration/version-history"
import { Users, MessageSquare, CheckCircle, History, Globe } from "lucide-react"
import type { TeamMember } from "@/lib/types/collaboration"

interface CollaboratePageProps {
  params: {
    websiteId: string
  }
}

export default function CollaboratePage({ params }: CollaboratePageProps) {
  const [currentUser, setCurrentUser] = useState<TeamMember | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUserData()
  }, [])

  const loadUserData = async () => {
    try {
      // Simulate API call - replace with actual user context
      const mockUser: TeamMember = {
        id: "user-1",
        email: "sarah@designstudio.com",
        name: "Sarah Johnson",
        role: "owner",
        status: "active",
        joinedAt: "2024-01-15T10:00:00Z",
        lastActive: "2024-01-20T15:30:00Z",
        permissions: [],
      }
      setCurrentUser(mockUser)
    } catch (error) {
      console.error("Failed to load user data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveChanges = (changes: any) => {
    console.log("Saving changes:", changes)
    // Would integrate with your website builder save logic
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-spark-purple"></div>
      </div>
    )
  }

  if (!currentUser) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
        <p className="text-muted-foreground">You don't have permission to access this collaboration space.</p>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      <div className="border-b bg-white px-6 py-4">
        <h1 className="text-2xl font-bold">Collaborative Workspace</h1>
        <p className="text-muted-foreground">Work together on your website in real-time</p>
      </div>

      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="editor" className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-5 mx-6 mt-4">
            <TabsTrigger value="editor">
              <Users className="mr-2 h-4 w-4" />
              Editor
            </TabsTrigger>
            <TabsTrigger value="comments">
              <MessageSquare className="mr-2 h-4 w-4" />
              Comments
            </TabsTrigger>
            <TabsTrigger value="approvals">
              <CheckCircle className="mr-2 h-4 w-4" />
              Approvals
            </TabsTrigger>
            <TabsTrigger value="versions">
              <History className="mr-2 h-4 w-4" />
              Versions
            </TabsTrigger>
            <TabsTrigger value="client">
              <Globe className="mr-2 h-4 w-4" />
              Client Portal
            </TabsTrigger>
          </TabsList>

          <TabsContent value="editor" className="flex-1 m-0">
            <CollaborativeEditor websiteId={params.websiteId} currentUser={currentUser} onSave={handleSaveChanges} />
          </TabsContent>

          <TabsContent value="comments" className="flex-1 m-6">
            <div className="text-center py-12">
              <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Comments View</h3>
              <p className="text-muted-foreground">
                This would show all comments across the website in a centralized view.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="approvals" className="flex-1 m-6">
            <ApprovalWorkflow websiteId={params.websiteId} currentUserId={currentUser.id} userRole={currentUser.role} />
          </TabsContent>

          <TabsContent value="versions" className="flex-1 m-6">
            <VersionHistory websiteId={params.websiteId} currentUserId={currentUser.id} />
          </TabsContent>

          <TabsContent value="client" className="flex-1 m-6">
            <ClientPortal websiteId={params.websiteId} isClientView={false} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
