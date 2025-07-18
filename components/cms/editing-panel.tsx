"use client"

import type React from "react"

import type { WebsiteState } from "@/hooks/use-website-builder-v2"
import { TextEditorPanel } from "./text-editor-panel"
import { ImageEditorPanel } from "./image-editor-panel"

export function EditingPanel({ state, dispatch }: { state: WebsiteState; dispatch: React.Dispatch<any> }) {
  const { selectedElement, components } = state

  const getSelectedElementData = () => {
    if (!selectedElement) return null
    const [componentId, ...path] = selectedElement.split(".")
    const component = components.find((c) => c.id === componentId)
    if (!component) return null
    // Simplified: assumes path is one level deep
    const content = path.length > 0 ? component.content[path[0]] : component.content
    return { component, content, path }
  }

  const selectedData = getSelectedElementData()

  const renderPanel = () => {
    if (!selectedElement || !selectedData) {
      return <p className="text-center text-muted-foreground p-8">Select an element to edit.</p>
    }
    // This logic would be more robust to determine content type
    if (typeof selectedData.content === "string") {
      return (
        <TextEditorPanel
          key={selectedElement}
          elementId={selectedElement}
          content={selectedData.content}
          dispatch={dispatch}
        />
      )
    }
    if (selectedElement.includes("image")) {
      return (
        <ImageEditorPanel
          key={selectedElement}
          elementId={selectedElement}
          content={selectedData.content}
          dispatch={dispatch}
        />
      )
    }
    return <p className="text-center text-muted-foreground p-8">This element has no editable properties.</p>
  }

  return <aside className="w-80 bg-warm-white border-l p-4 overflow-y-auto">{renderPanel()}</aside>
}
