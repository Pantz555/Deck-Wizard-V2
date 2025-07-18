"use client"

import type React from "react"
import { Reorder, useDragControls } from "framer-motion"
import { GripVertical, PlusCircle, Home, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { WebsiteComponent } from "@/hooks/use-website-builder-v2"

const componentIcons = {
  hero: <Home className="h-4 w-4" />,
  gallery: <ImageIcon className="h-4 w-4" />,
}

export function PageManager({
  components,
  dispatch,
}: {
  components: WebsiteComponent[]
  dispatch: React.Dispatch<any>
}) {
  const handleReorder = (newOrder: WebsiteComponent[]) => {
    // This is a simplified mapping. A real implementation would calculate startIndex and endIndex.
    // For this demo, we'll just pass the new array.
    // dispatch({ type: 'REORDER_COMPONENTS', payload: { newOrder } });
    console.log("Reordering components is not fully implemented in this demo.")
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Sections</h3>
        <Reorder.Group axis="y" values={components} onReorder={handleReorder} className="space-y-2">
          {components.map((component) => (
            <ReorderableItem key={component.id} component={component} />
          ))}
        </Reorder.Group>
      </div>
      <Button variant="outline" className="w-full bg-transparent">
        <PlusCircle className="mr-2 h-4 w-4" />
        Add Section
      </Button>
    </div>
  )
}

function ReorderableItem({ component }: { component: WebsiteComponent }) {
  const controls = useDragControls()
  return (
    <Reorder.Item
      value={component}
      dragListener={false}
      dragControls={controls}
      className="flex items-center justify-between p-2 bg-soft-gray rounded-md"
    >
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="cursor-grab active:cursor-grabbing h-8 w-8"
          onPointerDown={(e) => controls.start(e)}
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </Button>
        {componentIcons[component.type as keyof typeof componentIcons]}
        <span className="font-medium text-sm capitalize">{component.type} Section</span>
      </div>
    </Reorder.Item>
  )
}
