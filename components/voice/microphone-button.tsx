"use client"

import { Button } from "@/components/ui/button"
import { Mic, MicOff } from "lucide-react"
import { cn } from "@/lib/utils"

interface MicrophoneButtonProps {
  isListening: boolean
  onToggle: () => void
  className?: string
}

export function MicrophoneButton({ isListening, onToggle, className }: MicrophoneButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={onToggle}
      className={cn(
        "h-8 w-8 transition-colors",
        isListening
          ? "text-red-600 hover:text-red-700 hover:bg-red-50"
          : "text-gray-400 hover:text-gray-600 hover:bg-gray-50",
        className,
      )}
    >
      {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
    </Button>
  )
}
