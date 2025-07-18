"use client"

import { useReducer, useCallback } from "react"

// --- MOCK DATA & TYPES ---
export interface WebsiteComponent {
  id: string
  type: "hero" | "services" | "gallery"
  content: { [key: string]: any }
}

export interface WebsiteState {
  selectedElement: string | null // e.g., "hero.headline" or "gallery.image.2"
  history: { past: Omit<WebsiteState, "history">[]; future: Omit<WebsiteState, "history">[] }
  theme: { primaryColor: string; font: string }
  components: WebsiteComponent[]
}

export const initialState: WebsiteState = {
  selectedElement: null,
  history: { past: [], future: [] },
  theme: { primaryColor: "spark-purple", font: "font-sans" },
  components: [
    {
      id: "hero",
      type: "hero",
      content: {
        headline: "Build Websites with Magical Simplicity",
        subheadline: "Describe your business, and watch as Spark's AI crafts a stunning website for you in seconds.",
      },
    },
    {
      id: "gallery",
      type: "gallery",
      content: {
        title: "Our Work",
        images: [
          { id: 1, src: "/placeholder.svg?width=400&height=300", alt: "Abstract design 1" },
          { id: 2, src: "/placeholder.svg?width=400&height=300", alt: "Modern architecture" },
          { id: 3, src: "/placeholder.svg?width=400&height=300", alt: "Natural landscape" },
        ],
      },
    },
  ],
}
// --- END MOCK ---

type Action =
  | { type: "SELECT_ELEMENT"; payload: string | null }
  | { type: "UPDATE_ELEMENT_CONTENT"; payload: { elementId: string; content: any } }
  | { type: "REORDER_COMPONENTS"; payload: { startIndex: number; endIndex: number } }
  | { type: "UNDO" }
  | { type: "REDO" }

const websiteReducer = (state: WebsiteState, action: Action): WebsiteState => {
  const { past, future } = state.history
  const currentState = { components: state.components, theme: state.theme, selectedElement: state.selectedElement }

  switch (action.type) {
    case "SELECT_ELEMENT":
      return { ...state, selectedElement: action.payload }

    case "UPDATE_ELEMENT_CONTENT": {
      const { elementId, content } = action.payload
      const [componentId, ...contentPath] = elementId.split(".")
      const newComponents = state.components.map((comp) => {
        if (comp.id === componentId) {
          // This is a simplified deep update. A real implementation would use a library like immer.
          const newContent = { ...comp.content, [contentPath.join(".")]: content }
          return { ...comp, content: newContent }
        }
        return comp
      })
      return {
        ...state,
        history: { past: [...past, currentState], future: [] },
        components: newComponents,
      }
    }

    case "REORDER_COMPONENTS": {
      const { startIndex, endIndex } = action.payload
      const result = Array.from(state.components)
      const [removed] = result.splice(startIndex, 1)
      result.splice(endIndex, 0, removed)
      return {
        ...state,
        history: { past: [...past, currentState], future: [] },
        components: result,
      }
    }

    case "UNDO": {
      if (past.length === 0) return state
      const previous = past[past.length - 1]
      const newPast = past.slice(0, past.length - 1)
      return {
        ...previous,
        history: { past: newPast, future: [currentState, ...future] },
      }
    }

    case "REDO": {
      if (future.length === 0) return state
      const next = future[0]
      const newFuture = future.slice(1)
      return {
        ...next,
        history: { past: [...past, currentState], future: newFuture },
      }
    }

    default:
      return state
  }
}

export function useWebsiteBuilderV2() {
  const [state, dispatch] = useReducer(websiteReducer, initialState)

  const undo = useCallback(() => dispatch({ type: "UNDO" }), [])
  const redo = useCallback(() => dispatch({ type: "REDO" }), [])

  return {
    websiteState: state,
    dispatch,
    undo,
    redo,
    canUndo: state.history.past.length > 0,
    canRedo: state.history.future.length > 0,
  }
}
