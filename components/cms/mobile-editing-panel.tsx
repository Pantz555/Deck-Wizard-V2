"use client"

import type React from "react"
import { BottomSheet, BottomSheetContent, BottomSheetHeader, BottomSheetTitle } from "@/components/ui/bottom-sheet"
import { EditingPanel } from "./editing-panel"
import type { WebsiteState } from "@/hooks/use-website-builder-v2"

interface MobileEditingPanelProps {
  isOpen: boolean
  onClose: () => void
  state: WebsiteState
  dispatch: React.Dispatch<any>
}

export function MobileEditingPanel({ isOpen, onClose, state, dispatch }: MobileEditingPanelProps) {
  return (
    <BottomSheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <BottomSheetContent>
        <BottomSheetHeader>
          <BottomSheetTitle>Edit Element</BottomSheetTitle>
        </BottomSheetHeader>
        <div className="p-4">
          <EditingPanel state={state} dispatch={dispatch} />
        </div>
      </BottomSheetContent>
    </BottomSheet>
  )
}
