"use client"

import type React from "react"
import { useState, useEffect } from "react"
import type { WebsiteState } from "@/hooks/use-website-builder-v2"
import { LiveEditorPreview } from "@/components/cms/live-editor-preview"
import { MobileEditorHeader } from "@/components/cms/mobile-editor-header"
import { MobileEditingPanel } from "@/components/cms/mobile-editing-panel"
import { MobilePageManager } from "@/components/cms/mobile-page-manager"

export function MobileEditorLayout({ state, dispatch }: { state: WebsiteState; dispatch: React.Dispatch<any> }) {
  const [isEditingPanelOpen, setIsEditingPanelOpen] = useState(false)
  const [isPageManagerOpen, setIsPageManagerOpen] = useState(false)

  useEffect(() => {
    // Open the editing panel when an element is selected
    if (state.selectedElement) {
      setIsEditingPanelOpen(true)
    } else {
      setIsEditingPanelOpen(false)
    }
  }, [state.selectedElement])

  const handlePanelClose = () => {
    setIsEditingPanelOpen(false)
    // De-select element when panel is closed
    dispatch({ type: "SELECT_ELEMENT", payload: null })
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-soft-gray">
      <MobileEditorHeader onMenuClick={() => setIsPageManagerOpen(true)} />
      <main className="flex-1 overflow-hidden">
        <LiveEditorPreview state={state} dispatch={dispatch} />
      </main>

      <MobilePageManager
        isOpen={isPageManagerOpen}
        onClose={() => setIsPageManagerOpen(false)}
        components={state.components}
        dispatch={dispatch}
      />

      <MobileEditingPanel isOpen={isEditingPanelOpen} onClose={handlePanelClose} state={state} dispatch={dispatch} />
    </div>
  )
}
