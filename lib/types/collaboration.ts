export interface TeamMember {
  id: string
  email: string
  name: string
  avatar?: string
  role: "owner" | "admin" | "editor" | "viewer"
  status: "active" | "pending" | "inactive"
  joinedAt: string
  lastActive: string
  permissions: Permission[]
}

export interface Team {
  id: string
  name: string
  description?: string
  avatar?: string
  plan: "starter" | "professional" | "enterprise"
  createdAt: string
  ownerId: string
  members: TeamMember[]
  settings: TeamSettings
}

export interface Permission {
  resource: "website" | "analytics" | "settings" | "billing" | "members"
  action: "view" | "edit" | "delete" | "publish" | "manage"
  scope?: string // specific website ID or section
}

export interface TeamSettings {
  allowGuestAccess: boolean
  requireApprovalForPublishing: boolean
  enableComments: boolean
  enableVersionHistory: boolean
  clientPortalEnabled: boolean
  brandingEnabled: boolean
  customDomain?: string
}

export interface Comment {
  id: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  elementId?: string // specific element being commented on
  websiteId: string
  status: "open" | "resolved" | "archived"
  createdAt: string
  updatedAt: string
  replies: CommentReply[]
  mentions: string[]
}

export interface CommentReply {
  id: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  createdAt: string
  mentions: string[]
}

export interface ActivityLog {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  action: string
  resource: string
  resourceId: string
  details: Record<string, any>
  timestamp: string
  ipAddress?: string
}

export interface ApprovalRequest {
  id: string
  websiteId: string
  requesterId: string
  requesterName: string
  type: "publish" | "major_change" | "content_update"
  title: string
  description: string
  changes: Change[]
  status: "pending" | "approved" | "rejected"
  reviewerId?: string
  reviewerName?: string
  reviewedAt?: string
  reviewNotes?: string
  createdAt: string
}

export interface Change {
  id: string
  type: "add" | "edit" | "delete"
  elementId: string
  elementType: string
  before?: any
  after?: any
  description: string
}

export interface ClientPortal {
  id: string
  websiteId: string
  clientEmail: string
  clientName: string
  accessToken: string
  permissions: string[]
  expiresAt?: string
  createdAt: string
  lastAccessedAt?: string
  isActive: boolean
}
