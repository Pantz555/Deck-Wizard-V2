"use client"

import { Button } from "@/components/ui/button"
import { Menu, UploadCloud } from "lucide-react"

interface MobileEditorHeaderProps {
  onMenuClick: () => void
}

export function MobileEditorHeader({ onMenuClick }: MobileEditorHeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-warm-white px-4 shrink-0 z-10">
      <Button variant="ghost" size="icon" onClick={onMenuClick}>
        <Menu className="h-5 w-5" />
      </Button>
      <h1 className="text-lg font-semibold">Editor</h1>
      <Button size="sm">
        <UploadCloud className="mr-2 h-4 w-4" />
        Publish
      </Button>
    </header>
  )
}
