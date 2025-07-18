"use client"

import { useState, useEffect } from "react"
import { ClientPortal } from "@/components/collaboration/client-portal"
import type { ClientPortal as ClientPortalType } from "@/lib/types/collaboration"

interface ClientPortalPageProps {
  params: {
    token: string
  }
}

export default function ClientPortalPage({ params }: ClientPortalPageProps) {
  const [clientPortal, setClientPortal] = useState<ClientPortalType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadClientPortal()
  }, [params.token])

  const loadClientPortal = async () => {
    try {
      // Simulate API call to validate token and load portal data
      const mockPortal: ClientPortalType = {
        id: "portal-1",
        websiteId: "website-1",
        clientEmail: "alex@coffeeshop.com",
        clientName: "Alex Rivera",
        accessToken: params.token,
        permissions: ["view", "comment", "approve"],
        expiresAt: "2024-02-20T00:00:00Z",
        createdAt: "2024-01-20T10:00:00Z",
        lastAccessedAt: new Date().toISOString(),
        isActive: true,
      }

      // Check if token is valid and not expired
      if (new Date(mockPortal.expiresAt!) < new Date()) {
        setError("This portal link has expired. Please contact your design team for a new link.")
        return
      }

      setClientPortal(mockPortal)
    } catch (error) {
      console.error("Failed to load client portal:", error)
      setError("Invalid or expired portal link. Please contact your design team.")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-spark-purple"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Error</h1>
          <p className="text-muted-foreground mb-6">{error}</p>
          <a href="mailto:support@spark.com" className="text-spark-purple hover:underline">
            Contact Support
          </a>
        </div>
      </div>
    )
  }

  return <ClientPortal websiteId={clientPortal!.websiteId} isClientView={true} clientPortal={clientPortal!} />
}
