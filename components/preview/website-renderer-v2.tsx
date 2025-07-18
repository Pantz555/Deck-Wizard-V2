"use client"

import type React from "react"

import type { WebsiteState } from "@/hooks/use-website-builder-v2"
import { HeroSection } from "./website-components/hero-section"
import { GallerySection } from "./website-components/gallery-section"
import { EditableWrapper } from "@/components/cms/editable-wrapper"
import { Reorder } from "framer-motion"

const componentMap = {
  hero: HeroSection,
  gallery: GallerySection,
}

export function WebsiteRendererV2({ state, dispatch }: { state: WebsiteState; dispatch: React.Dispatch<any> }) {
  return (
    <div className={state.theme.font}>
      {state.components.map((component) => {
        const Component = componentMap[component.type as keyof typeof componentMap]
        if (!Component) return null

        return (
          <Reorder.Item key={component.id} value={component}>
            <EditableWrapper
              elementId={component.id}
              isSelected={state.selectedElement?.startsWith(component.id) ?? false}
              dispatch={dispatch}
            >
              <Component state={state} dispatch={dispatch} {...component.content} />
            </EditableWrapper>
          </Reorder.Item>
        )
      })}
    </div>
  )
}
