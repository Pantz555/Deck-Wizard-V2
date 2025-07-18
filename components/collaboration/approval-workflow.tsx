"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CheckCircle, XCircle, Clock, AlertCircle, Eye, MessageSquare, Globe, Edit } from "lucide-react"
import type { ApprovalRequest } from "@/lib/types/collaboration"

interface ApprovalWorkflowProps {
  websiteId: string
  currentUserId: string
  userRole: string
}

export function ApprovalWorkflow({ websiteId, currentUserId, userRole }: ApprovalWorkflowProps) {
  const [approvalRequests, setApprovalRequests] = useState<ApprovalRequest[]>([])
  const [selectedRequest, setSelectedRequest] = useState<ApprovalRequest | null>(null)
  const [reviewNotes, setReviewNotes] = useState("")
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadApprovalRequests()
  }, [websiteId])

  const loadApprovalRequests = async () => {
    try {
      // Simulate API call - replace with actual API
      const mockRequests: ApprovalRequest[] = [
        {
          id: "req-1",
          websiteId,
          requesterId: "user-3",
          requesterName: "Emma Davis",
          type: "publish",
          title: "Publish Coffee Shop Website",
          description: "Ready to publish the updated coffee shop website with new menu and pricing",
          changes: [
            {
              id: "change-1",
              type: "edit",
              elementId: "menu-section",
              elementType: "section",
              description: "Updated menu items and pricing",
              before: { items: ["Coffee", "Tea"] },
              after: { items: ["Coffee", "Tea", "Pastries", "Sandwiches"] },
            },
            {
              id: "change-2",
              type: "edit",
              elementId: "hero-section",
              elementType: "section",
              description: "Updated hero image and tagline",
              before: { tagline: "Best Coffee in Town" },
              after: { tagline: "Freshly Roasted Coffee & Artisan Pastries" },
            },
          ],
          status: "pending",
          createdAt: "2024-01-20T14:30:00Z",
        },
        {
          id: "req-2",
          websiteId,
          requesterId: "user-2",
          requesterName: "Mike Chen",
          type: "major_change",
          title: "Redesign About Section",
          description: "Complete redesign of the about section with new layout and content",
          changes: [
            {
              id: "change-3",
              type: "edit",
              elementId: "about-section",
              elementType: "section",
              description: "New layout with team photos and story",
              before: { layout: "simple" },
              after: { layout: "grid", teamPhotos: true },
            },
          ],
          status: "approved",
          reviewerId: "user-1",
          reviewerName: "Sarah Johnson",
          reviewedAt: "2024-01-20T16:00:00Z",
          reviewNotes: "Looks great! The new layout is much more engaging.",
          createdAt: "2024-01-20T10:00:00Z",
        },
      ]
      setApprovalRequests(mockRequests)
    } catch (error) {
      console.error("Failed to load approval requests:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleReviewRequest = (request: ApprovalRequest) => {
    setSelectedRequest(request)
    setReviewNotes("")
    setIsReviewModalOpen(true)
  }

  const handleApprove = async () => {
    if (!selectedRequest) return

    try {
      // API call to approve request
      const updatedRequest = {
        ...selectedRequest,
        status: "approved" as const,
        reviewerId: currentUserId,
        reviewerName: "Current User", // Would get from user context
        reviewedAt: new Date().toISOString(),
        reviewNotes,
      }

      setApprovalRequests((prev) => prev.map((req) => (req.id === selectedRequest.id ? updatedRequest : req)))

      setIsReviewModalOpen(false)
      setSelectedRequest(null)
    } catch (error) {
      console.error("Failed to approve request:", error)
    }
  }

  const handleReject = async () => {
    if (!selectedRequest) return

    try {
      // API call to reject request
      const updatedRequest = {
        ...selectedRequest,
        status: "rejected" as const,
        reviewerId: currentUserId,
        reviewerName: "Current User", // Would get from user context
        reviewedAt: new Date().toISOString(),
        reviewNotes,
      }

      setApprovalRequests((prev) => prev.map((req) => (req.id === selectedRequest.id ? updatedRequest : req)))

      setIsReviewModalOpen(false)
      setSelectedRequest(null)
    } catch (error) {
      console.error("Failed to reject request:", error)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-yellow-600 bg-yellow-100"
      case "approved":
        return "text-green-600 bg-green-100"
      case "rejected":
        return "text-red-600 bg-red-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "publish":
        return <Globe className="h-4 w-4 text-blue-500" />
      case "major_change":
        return <Edit className="h-4 w-4 text-purple-500" />
      case "content_update":
        return <MessageSquare className="h-4 w-4 text-green-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const canReview = (request: ApprovalRequest) => {
    return (
      request.status === "pending" &&
      request.requesterId !== currentUserId &&
      (userRole === "owner" || userRole === "admin")
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-spark-purple"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Approval Workflow</h2>
          <p className="text-muted-foreground">Review and approve website changes</p>
        </div>
        <Badge variant="secondary">{approvalRequests.filter((req) => req.status === "pending").length} pending</Badge>
      </div>

      <div className="space-y-4">
        {approvalRequests.map((request) => (
          <Card key={request.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    {getTypeIcon(request.type)}
                    <h3 className="font-semibold">{request.title}</h3>
                    <Badge variant="secondary" className={getStatusColor(request.status)}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(request.status)}
                        <span className="capitalize">{request.status}</span>
                      </div>
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{request.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Avatar className="h-4 w-4">
                        <AvatarFallback className="text-xs">
                          {request.requesterName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span>Requested by {request.requesterName}</span>
                    </div>
                    <span>•</span>
                    <span>{new Date(request.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => handleReviewRequest(request)}>
                    <Eye className="mr-2 h-4 w-4" />
                    Review
                  </Button>

                  {canReview(request) && (
                    <Button size="sm" onClick={() => handleReviewRequest(request)}>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Approve
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium mb-2">Changes ({request.changes.length})</h4>
                  <div className="space-y-2">
                    {request.changes.slice(0, 3).map((change) => (
                      <div key={change.id} className="flex items-center space-x-2 text-sm">
                        <Badge variant="outline" className="text-xs">
                          {change.type}
                        </Badge>
                        <span className="text-muted-foreground">{change.description}</span>
                      </div>
                    ))}
                    {request.changes.length > 3 && (
                      <p className="text-xs text-muted-foreground">+{request.changes.length - 3} more changes</p>
                    )}
                  </div>
                </div>

                {request.status !== "pending" && request.reviewerName && (
                  <div className="pt-3 border-t">
                    <div className="flex items-center space-x-2 text-sm">
                      <Avatar className="h-5 w-5">
                        <AvatarFallback className="text-xs">
                          {request.reviewerName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{request.reviewerName}</span>
                      <span className="text-muted-foreground">
                        {request.status === "approved" ? "approved" : "rejected"} this request
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {request.reviewedAt && new Date(request.reviewedAt).toLocaleDateString()}
                      </span>
                    </div>
                    {request.reviewNotes && (
                      <p className="text-sm text-muted-foreground mt-2 pl-7">"{request.reviewNotes}"</p>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {approvalRequests.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <CheckCircle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No approval requests</h3>
              <p className="text-muted-foreground">
                Approval requests will appear here when team members submit changes for review.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Review Modal */}
      <Dialog open={isReviewModalOpen} onOpenChange={setIsReviewModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Request</DialogTitle>
            <DialogDescription>
              Review the changes and provide feedback before approving or rejecting.
            </DialogDescription>
          </DialogHeader>

          {selectedRequest && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">{selectedRequest.title}</h3>
                <p className="text-sm text-muted-foreground">{selectedRequest.description}</p>
              </div>

              <div>
                <h4 className="font-medium mb-3">Changes to Review</h4>
                <div className="space-y-3 max-h-60 overflow-auto">
                  {selectedRequest.changes.map((change) => (
                    <Card key={change.id}>
                      <CardContent className="p-3">
                        <div className="flex items-start space-x-3">
                          <Badge variant="outline" className="text-xs">
                            {change.type}
                          </Badge>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{change.description}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Element: {change.elementType} ({change.elementId})
                            </p>
                            {change.before && change.after && (
                              <div className="mt-2 text-xs">
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <span className="font-medium text-red-600">Before:</span>
                                    <pre className="bg-red-50 p-1 rounded text-xs overflow-auto">
                                      {JSON.stringify(change.before, null, 2)}
                                    </pre>
                                  </div>
                                  <div>
                                    <span className="font-medium text-green-600">After:</span>
                                    <pre className="bg-green-50 p-1 rounded text-xs overflow-auto">
                                      {JSON.stringify(change.after, null, 2)}
                                    </pre>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Review Notes</label>
                <Textarea
                  placeholder="Add your feedback or notes about this request..."
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReviewModalOpen(false)}>
              Cancel
            </Button>
            {selectedRequest && canReview(selectedRequest) && (
              <>
                <Button variant="destructive" onClick={handleReject}>
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject
                </Button>
                <Button onClick={handleApprove}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
