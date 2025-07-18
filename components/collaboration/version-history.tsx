"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { History, GitBranch, Eye, RotateCcw, Download, Clock, Edit, Plus, Minus, ArrowRight } from "lucide-react"

interface Version {
  id: string
  version: string
  title: string
  description: string
  authorId: string
  authorName: string
  authorAvatar?: string
  createdAt: string
  changes: {
    added: number
    modified: number
    deleted: number
  }
  isCurrent: boolean
  tags: string[]
}

interface VersionHistoryProps {
  websiteId: string
  currentUserId: string
}

export function VersionHistory({ websiteId, currentUserId }: VersionHistoryProps) {
  const [versions, setVersions] = useState<Version[]>([])
  const [selectedVersion, setSelectedVersion] = useState<Version | null>(null)
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false)
  const [compareVersions, setCompareVersions] = useState<[Version | null, Version | null]>([null, null])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadVersionHistory()
  }, [websiteId])

  const loadVersionHistory = async () => {
    try {
      // Simulate API call - replace with actual API
      const mockVersions: Version[] = [
        {
          id: "v-1",
          version: "1.3.0",
          title: "Menu Update & New Hero Image",
          description: "Updated menu items, pricing, and added new hero image with better call-to-action",
          authorId: "user-3",
          authorName: "Emma Davis",
          authorAvatar: "/placeholder.svg?height=32&width=32",
          createdAt: "2024-01-20T16:30:00Z",
          changes: { added: 3, modified: 5, deleted: 1 },
          isCurrent: true,
          tags: ["published", "major"],
        },
        {
          id: "v-2",
          version: "1.2.1",
          title: "Typography & Color Adjustments",
          description: "Fine-tuned typography hierarchy and adjusted brand colors for better accessibility",
          authorId: "user-2",
          authorName: "Mike Chen",
          createdAt: "2024-01-20T14:15:00Z",
          changes: { added: 0, modified: 8, deleted: 0 },
          isCurrent: false,
          tags: ["minor", "design"],
        },
        {
          id: "v-3",
          version: "1.2.0",
          title: "About Section Redesign",
          description: "Complete redesign of about section with team photos and company story",
          authorId: "user-1",
          authorName: "Sarah Johnson",
          createdAt: "2024-01-19T11:45:00Z",
          changes: { added: 6, modified: 2, deleted: 3 },
          isCurrent: false,
          tags: ["published", "major", "approved"],
        },
        {
          id: "v-4",
          version: "1.1.2",
          title: "Mobile Responsiveness Fixes",
          description: "Fixed mobile layout issues and improved touch interactions",
          authorId: "user-2",
          authorName: "Mike Chen",
          createdAt: "2024-01-18T09:20:00Z",
          changes: { added: 2, modified: 12, deleted: 0 },
          isCurrent: false,
          tags: ["bugfix", "mobile"],
        },
        {
          id: "v-5",
          version: "1.1.0",
          title: "Initial Design Implementation",
          description: "First complete implementation of the coffee shop website design",
          authorId: "user-1",
          authorName: "Sarah Johnson",
          createdAt: "2024-01-15T10:00:00Z",
          changes: { added: 25, modified: 0, deleted: 0 },
          isCurrent: false,
          tags: ["published", "initial"],
        },
      ]
      setVersions(mockVersions)
    } catch (error) {
      console.error("Failed to load version history:", error)
    } finally {
      setLoading(false)
    }
  }

  const handlePreviewVersion = (version: Version) => {
    setSelectedVersion(version)
    // Would open preview modal or navigate to preview
    console.log("Previewing version:", version.version)
  }

  const handleRestoreVersion = async (version: Version) => {
    if (confirm(`Are you sure you want to restore to version ${version.version}? This will create a new version.`)) {
      try {
        // API call to restore version
        console.log("Restoring version:", version.version)
        // Would create new version based on selected version
      } catch (error) {
        console.error("Failed to restore version:", error)
      }
    }
  }

  const handleCompareVersions = (version1: Version, version2: Version) => {
    setCompareVersions([version1, version2])
    setIsCompareModalOpen(true)
  }

  const getTagColor = (tag: string) => {
    switch (tag) {
      case "published":
        return "text-green-600 bg-green-100"
      case "major":
        return "text-blue-600 bg-blue-100"
      case "minor":
        return "text-yellow-600 bg-yellow-100"
      case "bugfix":
        return "text-red-600 bg-red-100"
      case "approved":
        return "text-purple-600 bg-purple-100"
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
          <h2 className="text-2xl font-bold flex items-center">
            <History className="mr-2 h-6 w-6" />
            Version History
          </h2>
          <p className="text-muted-foreground">Track changes and restore previous versions</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <GitBranch className="mr-2 h-4 w-4" />
            Create Branch
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export History
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {versions.map((version, index) => (
          <Card
            key={version.id}
            className={`hover:shadow-md transition-shadow ${version.isCurrent ? "ring-2 ring-spark-purple" : ""}`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <Badge variant={version.isCurrent ? "default" : "secondary"} className="font-mono">
                      v{version.version}
                    </Badge>
                    {version.isCurrent && <Badge className="bg-spark-purple text-white">Current</Badge>}
                    {version.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className={getTagColor(tag)}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="font-semibold">{version.title}</h3>
                  <p className="text-sm text-muted-foreground">{version.description}</p>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-5 w-5">
                        <AvatarImage src={version.authorAvatar || "/placeholder.svg"} alt={version.authorName} />
                        <AvatarFallback className="text-xs">
                          {version.authorName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span>{version.authorName}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{formatTimestamp(version.createdAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => handlePreviewVersion(version)}>
                    <Eye className="mr-2 h-4 w-4" />
                    Preview
                  </Button>

                  {!version.isCurrent && (
                    <Button variant="outline" size="sm" onClick={() => handleRestoreVersion(version)}>
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Restore
                    </Button>
                  )}

                  {index < versions.length - 1 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCompareVersions(version, versions[index + 1])}
                    >
                      Compare
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-1 text-green-600">
                  <Plus className="h-3 w-3" />
                  <span>{version.changes.added} added</span>
                </div>
                <div className="flex items-center space-x-1 text-blue-600">
                  <Edit className="h-3 w-3" />
                  <span>{version.changes.modified} modified</span>
                </div>
                <div className="flex items-center space-x-1 text-red-600">
                  <Minus className="h-3 w-3" />
                  <span>{version.changes.deleted} deleted</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {versions.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <History className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No version history</h3>
              <p className="text-muted-foreground">
                Version history will appear here as you make changes to your website.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Compare Versions Modal */}
      <Dialog open={isCompareModalOpen} onOpenChange={setIsCompareModalOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Compare Versions</DialogTitle>
            <DialogDescription>View the differences between two versions of your website.</DialogDescription>
          </DialogHeader>

          {compareVersions[0] && compareVersions[1] && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <Badge variant="secondary" className="font-mono">
                    v{compareVersions[0].version}
                  </Badge>
                  <h3 className="font-semibold mt-2">{compareVersions[0].title}</h3>
                  <p className="text-sm text-muted-foreground">{compareVersions[0].authorName}</p>
                </div>
                <div className="text-center">
                  <Badge variant="secondary" className="font-mono">
                    v{compareVersions[1].version}
                  </Badge>
                  <h3 className="font-semibold mt-2">{compareVersions[1].title}</h3>
                  <p className="text-sm text-muted-foreground">{compareVersions[1].authorName}</p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRight className="h-6 w-6 text-muted-foreground" />
              </div>

              <div className="border rounded-lg p-4 bg-gray-50">
                <h4 className="font-medium mb-3">Changes Summary</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {compareVersions[1].changes.added - compareVersions[0].changes.added}
                    </div>
                    <p className="text-muted-foreground">Added</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {compareVersions[1].changes.modified - compareVersions[0].changes.modified}
                    </div>
                    <p className="text-muted-foreground">Modified</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">
                      {compareVersions[1].changes.deleted - compareVersions[0].changes.deleted}
                    </div>
                    <p className="text-muted-foreground">Deleted</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Detailed Changes</h4>
                <div className="space-y-2 max-h-60 overflow-auto">
                  <div className="border rounded p-3 bg-green-50">
                    <div className="flex items-center space-x-2 text-green-800">
                      <Plus className="h-4 w-4" />
                      <span className="font-medium">Added: New menu section</span>
                    </div>
                    <p className="text-sm text-green-700 mt-1">Added comprehensive menu with categories and pricing</p>
                  </div>
                  <div className="border rounded p-3 bg-blue-50">
                    <div className="flex items-center space-x-2 text-blue-800">
                      <Edit className="h-4 w-4" />
                      <span className="font-medium">Modified: Hero section</span>
                    </div>
                    <p className="text-sm text-blue-700 mt-1">Updated hero image and call-to-action button</p>
                  </div>
                  <div className="border rounded p-3 bg-red-50">
                    <div className="flex items-center space-x-2 text-red-800">
                      <Minus className="h-4 w-4" />
                      <span className="font-medium">Removed: Old contact form</span>
                    </div>
                    <p className="text-sm text-red-700 mt-1">Replaced with new contact section layout</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCompareModalOpen(false)}>
              Close
            </Button>
            <Button>
              <Eye className="mr-2 h-4 w-4" />
              View Side by Side
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
