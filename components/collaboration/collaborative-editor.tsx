"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { MessageSquare, Users, Eye, EyeOff, Save, Clock, AlertCircle } from "lucide-react"
import { collaboration } from "@/lib/collaboration-engine"
import type { TeamMember, Comment } from "@/lib/types/collaboration"

interface CollaborativeEditorProps {
  websiteId: string
  currentUser: TeamMember
  onSave: (changes: any) => void
}

export function CollaborativeEditor({ websiteId, currentUser, onSave }: CollaborativeEditorProps) {
  const [activeUsers, setActiveUsers] = useState<TeamMember[]>([])
  const [comments, setComments] = useState<Comment[]>([])
  const [showComments, setShowComments] = useState(true)
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const [newComment, setNewComment] = useState("")
  const [cursors, setCursors] = useState<Record<string, { x: number; y: number; user: TeamMember }>>({})
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const editorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Connect to collaboration server
    collaboration.connect(websiteId, currentUser.id)

    // Set up event listeners
    collaboration.on("connected", () => setIsConnected(true))
    collaboration.on("disconnected", () => setIsConnected(false))
    collaboration.on("user-joined", handleUserJoined)
    collaboration.on("user-left", handleUserLeft)
    collaboration.on("cursor-update", handleCursorUpdate)
    collaboration.on("edit", handleRemoteEdit)
    collaboration.on("comment-added", handleCommentAdded)

    return () => {
      collaboration.disconnect()
    }
  }, [websiteId, currentUser.id])

  const handleUserJoined = (user: TeamMember) => {
    setActiveUsers((prev) => [...prev.filter((u) => u.id !== user.id), user])
  }

  const handleUserLeft = (userId: string) => {
    setActiveUsers((prev) => prev.filter((u) => u.id !== userId))
    setCursors((prev) => {
      const newCursors = { ...prev }
      delete newCursors[userId]
      return newCursors
    })
  }

  const handleCursorUpdate = (data: { userId: string; position: { x: number; y: number }; user: TeamMember }) => {
    setCursors((prev) => ({
      ...prev,
      [data.userId]: { x: data.position.x, y: data.position.y, user: data.user },
    }))
  }

  const handleRemoteEdit = (data: { elementId: string; changes: any; userId: string }) => {
    if (data.userId !== currentUser.id) {
      // Apply remote changes to the editor
      console.log("Applying remote edit:", data)
      // This would integrate with your website builder to apply changes
    }
  }

  const handleCommentAdded = (comment: Comment) => {
    setComments((prev) => [...prev, comment])
  }

  const handleElementClick = (elementId: string, event: React.MouseEvent) => {
    setSelectedElement(elementId)

    // Send cursor position to other users
    const rect = editorRef.current?.getBoundingClientRect()
    if (rect) {
      collaboration.sendCursor(websiteId, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        elementId,
      })
    }
  }

  const handleAddComment = () => {
    if (!newComment.trim() || !selectedElement) return

    const comment: Partial<Comment> = {
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      content: newComment,
      elementId: selectedElement,
      websiteId,
      status: "open",
      replies: [],
      mentions: [],
    }

    collaboration.sendComment(websiteId, comment)
    setNewComment("")
  }

  const handleSaveChanges = () => {
    onSave({ websiteId, timestamp: Date.now() })
    setHasUnsavedChanges(false)
  }

  const getElementComments = (elementId: string) => {
    return comments.filter((comment) => comment.elementId === elementId)
  }

  return (
    <div className="relative h-full">
      {/* Collaboration Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`} />
            <span className="text-sm font-medium">{isConnected ? "Connected" : "Disconnected"}</span>
          </div>

          {/* Active Users */}
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div className="flex -space-x-2">
              {activeUsers.slice(0, 5).map((user) => (
                <Avatar key={user.id} className="h-6 w-6 border-2 border-white">
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback className="text-xs">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              ))}
              {activeUsers.length > 5 && (
                <div className="h-6 w-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
                  <span className="text-xs font-medium">+{activeUsers.length - 5}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => setShowComments(!showComments)}>
            {showComments ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
            Comments ({comments.length})
          </Button>

          {hasUnsavedChanges && (
            <Button size="sm" onClick={handleSaveChanges}>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          )}
        </div>
      </div>

      <div className="flex h-full">
        {/* Main Editor Area */}
        <div className="flex-1 relative" ref={editorRef}>
          {/* Live Cursors */}
          {Object.entries(cursors).map(([userId, cursor]) => (
            <div key={userId} className="absolute pointer-events-none z-50" style={{ left: cursor.x, top: cursor.y }}>
              <div className="flex items-center space-x-1">
                <div className="w-4 h-4 bg-spark-purple rounded-full border-2 border-white shadow-lg" />
                <Badge variant="secondary" className="text-xs">
                  {cursor.user.name}
                </Badge>
              </div>
            </div>
          ))}

          {/* Website Editor Content */}
          <div className="p-6 h-full overflow-auto">
            {/* Mock website elements - replace with actual website renderer */}
            <div
              className="border-2 border-dashed border-gray-200 p-8 rounded-lg cursor-pointer hover:border-spark-purple transition-colors relative"
              onClick={(e) => handleElementClick("hero-section", e)}
            >
              <h1 className="text-4xl font-bold mb-4">Hero Section</h1>
              <p className="text-lg text-muted-foreground">Click to edit this section</p>

              {/* Comment indicators */}
              {getElementComments("hero-section").length > 0 && (
                <div className="absolute top-2 right-2">
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    <MessageSquare className="mr-1 h-3 w-3" />
                    {getElementComments("hero-section").length}
                  </Badge>
                </div>
              )}
            </div>

            <div
              className="border-2 border-dashed border-gray-200 p-8 rounded-lg cursor-pointer hover:border-spark-purple transition-colors relative mt-6"
              onClick={(e) => handleElementClick("about-section", e)}
            >
              <h2 className="text-2xl font-bold mb-4">About Section</h2>
              <p className="text-muted-foreground">Click to edit this section</p>

              {getElementComments("about-section").length > 0 && (
                <div className="absolute top-2 right-2">
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    <MessageSquare className="mr-1 h-3 w-3" />
                    {getElementComments("about-section").length}
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comments Sidebar */}
        {showComments && (
          <div className="w-80 border-l bg-gray-50 flex flex-col">
            <div className="p-4 border-b bg-white">
              <h3 className="font-semibold flex items-center">
                <MessageSquare className="mr-2 h-4 w-4" />
                Comments
              </h3>
            </div>

            <div className="flex-1 overflow-auto p-4 space-y-4">
              {selectedElement ? (
                <>
                  {/* Add Comment */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} />
                            <AvatarFallback className="text-xs">
                              {currentUser.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">Add a comment</span>
                        </div>
                        <Textarea
                          placeholder="Leave a comment..."
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          rows={3}
                        />
                        <Button size="sm" onClick={handleAddComment} disabled={!newComment.trim()}>
                          Comment
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Existing Comments */}
                  {getElementComments(selectedElement).map((comment) => (
                    <Card key={comment.id}>
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage
                                  src={comment.authorAvatar || "/placeholder.svg"}
                                  alt={comment.authorName}
                                />
                                <AvatarFallback className="text-xs">
                                  {comment.authorName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm font-medium">{comment.authorName}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <p className="text-sm">{comment.content}</p>
                          <Badge variant={comment.status === "open" ? "default" : "secondary"} className="text-xs">
                            {comment.status}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </>
              ) : (
                <div className="text-center py-8">
                  <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Select an element to view or add comments</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Unsaved Changes Warning */}
      {hasUnsavedChanges && (
        <div className="absolute bottom-4 left-4 right-4">
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-3">
              <div className="flex items-center space-x-2 text-orange-800">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm font-medium">You have unsaved changes</span>
                <Button size="sm" variant="outline" onClick={handleSaveChanges}>
                  Save Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
