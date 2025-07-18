"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { integrations as initialIntegrations, type Integration } from "@/data/publish"
import Image from "next/image"
import { Check, Link, Loader2 } from "lucide-react"

export function IntegrationsManager() {
  const [integrations, setIntegrations] = useState<Integration[]>(initialIntegrations)
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleToggle = (id: Integration["id"]) => {
    setLoadingId(id)
    setTimeout(() => {
      setIntegrations((prev) => prev.map((int) => (int.id === id ? { ...int, isConnected: !int.isConnected } : int)))
      setLoadingId(null)
    }, 1500)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Integrations</CardTitle>
        <CardDescription>Connect your favorite tools to extend your site's functionality.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {integrations.map((integration) => (
          <div key={integration.id} className="flex items-center gap-4">
            <Image
              src={integration.logo || "/placeholder.svg"}
              alt={integration.name}
              width={40}
              height={40}
              className="rounded-md"
            />
            <div className="flex-1">
              <p className="font-semibold">{integration.name}</p>
              <p className="text-xs text-muted-foreground">{integration.category}</p>
            </div>
            <Button
              size="sm"
              variant={integration.isConnected ? "secondary" : "default"}
              onClick={() => handleToggle(integration.id)}
              disabled={loadingId === integration.id}
            >
              {loadingId === integration.id ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : integration.isConnected ? (
                <Check className="mr-2 h-4 w-4" />
              ) : (
                <Link className="mr-2 h-4 w-4" />
              )}
              {integration.isConnected ? "Connected" : "Connect"}
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
