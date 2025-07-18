"use client"

import type React from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { PageManager } from "./page-manager"
import type { WebsiteComponent } from "@/hooks/use-website-builder-v2"

interface MobilePageManagerProps {
  isOpen: boolean
  onClose: () => void
  components: WebsiteComponent[]
  dispatch: React.Dispatch<any>
}

export function MobilePageManager({ isOpen, onClose, components, dispatch }: MobilePageManagerProps) {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle>Pages & Sections</SheetTitle>
        </SheetHeader>
        <div className="p-4">
          <PageManager components={components} dispatch={dispatch} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
