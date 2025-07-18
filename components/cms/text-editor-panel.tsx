"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Wand2, Bold, Italic } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock AI functions
const aiActions = {
  shorten: (text: string) =>
    text
      .split(" ")
      .slice(0, Math.floor(text.split(" ").length * 0.8))
      .join(" ") + "...",
  expand: (text: string) => text + " Furthermore, we provide excellent customer service and support.",
  professional: (text: string) => `Our organization offers: ${text.charAt(0).toUpperCase() + text.slice(1)}.`,
}

export function TextEditorPanel({
  elementId,
  content,
  dispatch,
}: {
  elementId: string
  content: string
  dispatch: React.Dispatch<any>
}) {
  const [text, setText] = useState(content)

  useEffect(() => {
    const handler = setTimeout(() => {
      if (text !== content) {
        dispatch({ type: "UPDATE_ELEMENT_CONTENT", payload: { elementId, content: text } })
      }
    }, 500) // Auto-save debounce
    return () => clearTimeout(handler)
  }, [text, content, dispatch, elementId])

  const handleAiAction = (action: keyof typeof aiActions) => {
    setText(aiActions[action](text))
  }

  return (
    <div className="space-y-4">
      <Label htmlFor="text-editor" className="text-lg font-semibold">
        Edit Text
      </Label>
      <div className="flex items-center gap-1 border rounded-md p-1">
        <Button variant="ghost" size="icon">
          <Bold className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon">
          <Italic className="h-4 w-4" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="ml-auto">
              <Wand2 className="mr-2 h-4 w-4" /> Improve
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => handleAiAction("shorten")}>Make Shorter</DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAiAction("expand")}>Expand</DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAiAction("professional")}>Make more professional</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Textarea id="text-editor" value={text} onChange={(e) => setText(e.target.value)} rows={8} />
    </div>
  )
}
