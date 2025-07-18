"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog"
import Image from "next/image"
import type { Template } from "@/data/templates"
import { Code, X } from "lucide-react"

interface PreviewModalProps {
  template: Template | null
  onClose: () => void
}

export function PreviewModal({ template, onClose }: PreviewModalProps) {
  if (!template) return null

  return (
    <Dialog open={!!template} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl p-0">
        <DialogHeader className="p-4 border-b">
          <DialogTitle>{template.name}</DialogTitle>
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogHeader>
        <div className="p-4">
          <div className="relative aspect-video w-full">
            <Image
              src={template.imageUrl || "/placeholder.svg"}
              alt={`Preview of ${template.name}`}
              fill
              className="object-contain rounded-md"
            />
          </div>
        </div>
        <DialogFooter className="p-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button>
            <Code className="mr-2 h-4 w-4" /> Use This Template
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
