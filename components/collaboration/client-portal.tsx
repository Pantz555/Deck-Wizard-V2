"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Globe,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Share2,
  Download,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import type { ClientPortalType } from "@/lib/types/collaboration"

interface ClientPortalProps {
  websiteId: string
  isClientView?: boolean
  clientPortal?: ClientPortalType
}

export function ClientPortal({ websiteId, isClientView = false, clientPortal }: ClientPortalProps) {
  const [feedback, setFeedback] = useState("")
  const [rating, setRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedbackHistory, setFeedbackHistory] = useState<any[]>([])
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [shareEmail, setShareEmail] = useState("")
  const [shareMessage, setShareMessage] = useState("")

  useEffect(() => {
    loadFeedbackHistory()
  }, [websiteId])

  const loadFeedbackHistory = async () => {
    try {
      // Simulate API call - replace with actual API
      const mockFeedback = [
        {
          id: "feedback-1",
          clientName: "Alex Rivera",
          clientEmail: "alex@coffeeshop.com",
          rating: 5,
          feedback: "Love the new design! The color scheme is perfect and the layout is very user-friendly.",
          status: "approved",
          createdAt: "2024-01-20T10:30:00Z",
          section: "Overall Design",
        },
        {
          id: "feedback-2",
          clientName: "Alex Rivera",
          clientEmail: "alex@coffeeshop.com",
          rating: 4,
          feedback: "The menu section looks great, but could we make the prices a bit larger?",
          status: "pending",
          createdAt: "2024-01-19T14:15:00Z",
          section: "Menu Section",
        },
      ]
      setFeedbackHistory(mockFeedback)
    } catch (error) {
      console.error("Failed to load feedback history:", error)
    }
  }

  const handleSubmitFeedback = async () => {
    if (!feedback.trim()) return

    setIsSubmitting(true)
    try {
      // API call to submit feedback
      const newFeedback = {
        id: `feedback-${Date.now()}`,
        clientName: clientPortal?.clientName || "Client",
        clientEmail: clientPortal?.clientEmail || "",
        rating,
        feedback,
        status: "pending",
        createdAt: new Date().toISOString(),
        section: "General",
      }

      setFeedbackHistory((prev) => [newFeedback, ...prev])
      setFeedback("")
      setRating(0)
    } catch (error) {
      console.error("Failed to submit feedback:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSharePortal = async () => {
    if (!shareEmail.trim()) return

    try {
      // API call to share portal
      console.log("Sharing portal with:", shareEmail)
      setIsShareModalOpen(false)
      setShareEmail("")
      setShareMessage("")
    } catch (error) {
      console.error("Failed to share portal:", error)
    }
  }

  const renderStars = (currentRating: number, interactive = false) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => interactive && setRating(star)}
            className={`${interactive ? "cursor-pointer hover:scale-110" : "cursor-default"} transition-transform`}
            disabled={!interactive}
          >
            <Star
              className={`h-5 w-5 ${star <= currentRating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
            />
          </button>
        ))}
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "text-green-600 bg-green-100"
      case "pending":
        return "text-yellow-600 bg-yellow-100"
      case "rejected":
        return "text-red-600 bg-red-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  if (isClientView) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Client Header */}
        <div className="bg-white border-b">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Website Review Portal</h1>
                <p className="text-muted-foreground">Coffee Shop Pro - Review & Feedback</p>
              </div>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                Client Access
              </Badge>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Website Preview */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="mr-2 h-5 w-5" />
                    Website Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Globe className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">Website preview would appear here</p>
                      <Button variant="outline" className="mt-4 bg-transparent">
                        <Eye className="mr-2 h-4 w-4" />
                        View Full Site
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Feedback Panel */}
            <div className="space-y-6">
              {/* Submit Feedback */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="mr-2 h-5 w-5" />
                    Your Feedback
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Overall Rating</Label>
                    <div className="mt-2">{renderStars(rating, true)}</div>
                  </div>

                  <div>
                    <Label>Comments & Suggestions</Label>
                    <Textarea
                      placeholder="Share your thoughts about the website design, content, or functionality..."
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      rows={4}
                      className="mt-2"
                    />
                  </div>

                  <Button onClick={handleSubmitFeedback} disabled={!feedback.trim() || isSubmitting} className="w-full">
                    {isSubmitting ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Submit Feedback
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <ThumbsUp className="mr-2 h-4 w-4" />
                    Approve Design
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <ThumbsDown className="mr-2 h-4 w-4" />
                    Request Changes
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="mr-2 h-4 w-4" />
                    Download Assets
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Feedback History */}
          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Feedback History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {feedbackHistory.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {item.clientName
                                .split(" ")
                                .map((n: string) => n[0])
                                .join("")
                                .toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{item.clientName}</p>
                            <p className="text-sm text-muted-foreground">{item.section}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {renderStars(item.rating)}
                          <Badge variant="secondary" className={getStatusColor(item.status)}>
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm mb-2">{item.feedback}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // Team member view of client portal management
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Client Portal</h2>
          <p className="text-muted-foreground">Manage client access and collect feedback</p>
        </div>
        <Button onClick={() => setIsShareModalOpen(true)}>
          <Share2 className="mr-2 h-4 w-4" />
          Share Portal
        </Button>
      </div>

      {/* Portal Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Globe className="mr-2 h-5 w-5" />
            Portal Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">Active</div>
              <p className="text-sm text-muted-foreground">Portal Status</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">3</div>
              <p className="text-sm text-muted-foreground">Client Views</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{feedbackHistory.length}</div>
              <p className="text-sm text-muted-foreground">Feedback Items</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Client Feedback */}
      <Card>
        <CardHeader>
          <CardTitle>Client Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {feedbackHistory.map((item) => (
              <div key={item.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {item.clientName
                          .split(" ")
                          .map((n: string) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{item.clientName}</p>
                      <p className="text-sm text-muted-foreground">{item.clientEmail}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {renderStars(item.rating)}
                    <Badge variant="secondary" className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm mb-3">{item.feedback}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{item.section}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <CheckCircle className="mr-1 h-3 w-3" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline">
                      <MessageSquare className="mr-1 h-3 w-3" />
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {feedbackHistory.length === 0 && (
              <div className="text-center py-8">
                <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No feedback yet</h3>
                <p className="text-muted-foreground">
                  Client feedback will appear here once they start reviewing the website.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Share Portal Modal */}
      <Dialog open={isShareModalOpen} onOpenChange={setIsShareModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Client Portal</DialogTitle>
            <DialogDescription>
              Send a secure link to your client so they can review and provide feedback on the website.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="shareEmail">Client Email</Label>
              <Input
                id="shareEmail"
                type="email"
                placeholder="client@example.com"
                value={shareEmail}
                onChange={(e) => setShareEmail(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="shareMessage">Personal Message (Optional)</Label>
              <Textarea
                id="shareMessage"
                placeholder="Hi! Please review our latest design and share your feedback..."
                value={shareMessage}
                onChange={(e) => setShareMessage(e.target.value)}
                rows={3}
              />
            </div>

            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="flex items-center space-x-2 text-blue-800">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Portal Access</span>
              </div>
              <p className="text-sm text-blue-700 mt-1">
                The client will receive a secure link that expires in 30 days. They can view the website and leave
                feedback without needing an account.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsShareModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSharePortal} disabled={!shareEmail.trim()}>
              <Share2 className="mr-2 h-4 w-4" />
              Send Portal Link
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
