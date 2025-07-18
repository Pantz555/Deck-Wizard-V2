"use client"

import type React from "react"
import { useState } from "react"
import { motion, Reorder } from "framer-motion"
import type { WebsiteState } from "@/hooks/use-website-builder-v2"
import { WebsiteRendererV2 } from "@/components/preview/website-renderer-v2"

export function LiveEditorPreview({
  state,
  dispatch,
}: {
  state: WebsiteState
  dispatch: React.Dispatch<any>
}) {
  const [scale, setScale] = useState(1)

  const handleReorder = (newOrder: any[]) => {
    // Placeholder for reordering logic
  }

  return (
    <div className="flex-1 bg-warm-white overflow-auto p-4 flex items-start justify-center">
      <motion.div
        className="origin-top"
        style={{ scale }}
        onWheel={(e) => {
          if (e.ctrlKey) {
            e.preventDefault()
            setScale((s) => Math.max(0.5, Math.min(2, s - e.deltaY * 0.001)))
          }
        }}
      >
        <motion.div
          drag
          dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
          dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
          className="max-w-4xl mx-auto shadow-lg"
        >
          <Reorder.Group axis="y" values={state.components} onReorder={handleReorder}>
            <WebsiteRendererV2 state={state} dispatch={dispatch} />
          </Reorder.Group>
        </motion.div>
      </motion.div>
    </div>
  )
}
