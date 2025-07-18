"use client"

import { useState } from "react"
import { PublishStatus } from "@/components/publish/publish-status"
import { DomainManager } from "@/components/publish/domain-manager"
import { IntegrationsManager } from "@/components/publish/integrations-manager"
import { PublishHistory } from "@/components/publish/publish-history"
import { PublishModal } from "@/components/publish/publish-modal"
import { Button } from "@/components/ui/button"
import { UploadCloud } from "lucide-react"

export default function PublishPage() {
  const [isPublishing, setIsPublishing] = useState(false)

  const handlePublish = () => {
    setIsPublishing(true)
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-charcoal">Publishing</h1>
          <p className="text-muted-foreground">Manage your domain, integrations, and deployments.</p>
        </div>
        <Button size="lg" onClick={handlePublish}>
          <UploadCloud className="mr-2 h-5 w-5" />
          Publish Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <PublishStatus />
          <DomainManager />
          <PublishHistory />
        </div>
        <div className="lg:col-span-1">
          <IntegrationsManager />
        </div>
      </div>

      {isPublishing && <PublishModal onClose={() => setIsPublishing(false)} />}
    </div>
  )
}
