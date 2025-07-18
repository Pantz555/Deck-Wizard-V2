"use client"

import { useState } from "react"
import { Monitor, Tablet, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WebsiteRenderer } from "./website-renderer"
import { cn } from "@/lib/utils"
import type { WebsiteState } from "@/lib/website-initial-state"
import { motion } from "framer-motion"

type Device = "desktop" | "tablet" | "mobile"

const deviceConfig = {
  desktop: { width: "100%", height: "100%", scale: 1 },
  tablet: { width: "768px", height: "1024px", scale: 0.7 },
  mobile: { width: "375px", height: "667px", scale: 0.8 },
}

export function DevicePreview({ websiteState }: { websiteState: WebsiteState }) {
  const [device, setDevice] = useState<Device>("desktop")

  return (
    <div className="flex flex-col h-full w-full items-center">
      {/* Device Controls */}
      <div className="flex items-center gap-2 p-2 rounded-lg bg-charcoal mb-4">
        <Button size="icon" variant={device === "desktop" ? "secondary" : "ghost"} onClick={() => setDevice("desktop")}>
          <Monitor className="h-5 w-5" />
        </Button>
        <Button size="icon" variant={device === "tablet" ? "secondary" : "ghost"} onClick={() => setDevice("tablet")}>
          <Tablet className="h-5 w-5" />
        </Button>
        <Button size="icon" variant={device === "mobile" ? "secondary" : "ghost"} onClick={() => setDevice("mobile")}>
          <Smartphone className="h-5 w-5" />
        </Button>
      </div>

      {/* Preview Area */}
      <div className="flex-1 w-full flex items-center justify-center overflow-hidden">
        <motion.div
          className={cn(
            "bg-warm-white shadow-2xl transition-all duration-500 ease-in-out",
            device === "mobile" && "rounded-[40px] border-[14px] border-black",
            device === "tablet" && "rounded-[20px] border-[10px] border-black",
          )}
          animate={deviceConfig[device]}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="w-full h-full overflow-y-auto">
            <WebsiteRenderer state={websiteState} />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
