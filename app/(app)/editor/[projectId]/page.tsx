"use client"

import { useWebsiteBuilderV2 } from "@/hooks/use-website-builder-v2"
import { useMediaQuery } from "@/hooks/use-media-query"
import { PageManager } from "@/components/cms/page-manager"
import { LiveEditorPreview } from "@/components/cms/live-editor-preview"
import { EditingPanel } from "@/components/cms/editing-panel"
import { EditorToolbar } from "@/components/cms/editor-toolbar"
import { MobileEditorLayout } from "@/components/layout/mobile-editor-layout"

export default function EditorPageV2() {
  const { websiteState, dispatch, undo, redo, canUndo, canRedo } = useWebsiteBuilderV2()
  const isMobile = useMediaQuery("(max-width: 767px)")

  if (isMobile) {
    return <MobileEditorLayout state={websiteState} dispatch={dispatch} />
  }

  return (
    <div className="flex h-full w-full bg-soft-gray">
      {/* Left Panel: Page & Section Management */}
      <PageManager components={websiteState.components} dispatch={dispatch} />

      {/* Center Panel: Live, Clickable Preview */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <EditorToolbar undo={undo} redo={redo} canUndo={canUndo} canRedo={canRedo} />
        <LiveEditorPreview state={websiteState} dispatch={dispatch} />
      </div>

      {/* Right Panel: Contextual Editing Tools */}
      <EditingPanel state={websiteState} dispatch={dispatch} />
    </div>
  )
}
