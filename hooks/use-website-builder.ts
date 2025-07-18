"use client"

import { useReducer } from "react"
import { initialState, type WebsiteState, type WebsiteComponent } from "@/lib/website-initial-state"

type Action =
  | { type: "ADD_COMPONENT"; component: WebsiteComponent }
  | { type: "UPDATE_CONTENT"; componentId: string; content: { [key: string]: any } }
  | { type: "SET_HERO"; content: { headline: string; subheadline: string } }
  | { type: "ADD_SERVICE"; service: { name: string; description: string } }

function websiteReducer(state: WebsiteState, action: Action): WebsiteState {
  switch (action.type) {
    case "ADD_COMPONENT":
      return {
        ...state,
        components: [...state.components, action.component],
      }
    case "UPDATE_CONTENT":
      return {
        ...state,
        components: state.components.map((comp) =>
          comp.id === action.componentId ? { ...comp, content: { ...comp.content, ...action.content } } : comp,
        ),
      }
    case "SET_HERO": {
      const heroExists = state.components.some((c) => c.type === "hero")
      if (heroExists) {
        return {
          ...state,
          components: state.components.map((c) =>
            c.type === "hero" ? { ...c, content: { ...c.content, ...action.content } } : c,
          ),
        }
      }
      return {
        ...state,
        components: [{ id: "hero", type: "hero", content: action.content }, ...state.components],
      }
    }
    case "ADD_SERVICE": {
      const servicesExists = state.components.some((c) => c.type === "services")
      if (servicesExists) {
        return {
          ...state,
          components: state.components.map((c) =>
            c.type === "services"
              ? { ...c, content: { ...c.content, items: [...(c.content.items || []), action.service] } }
              : c,
          ),
        }
      }
      return {
        ...state,
        components: [
          ...state.components,
          {
            id: "services",
            type: "services",
            content: { title: "Our Services", items: [action.service] },
          },
        ],
      }
    }
    default:
      return state
  }
}

export function useWebsiteBuilder() {
  const [state, dispatch] = useReducer(websiteReducer, initialState)
  return { websiteState: state, dispatch }
}
