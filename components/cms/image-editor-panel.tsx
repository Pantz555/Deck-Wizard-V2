"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Upload } from "lucide-react"

export function ImageEditorPanel({
  elementId,
  content,
  dispatch,
}: {
  elementId: string
  content: { src: string; alt: string }
  dispatch: React.Dispatch<any>
}) {
  const [altText, setAltText] = useState(content.alt)

  useEffect(() => {
    const handler = setTimeout(() => {
      if (altText !== content.alt) {
        // In a real app, you'd dispatch an update for the specific property
        // dispatch({ type: 'UPDATE_ELEMENT_CONTENT', payload: { elementId, content: { ...content, alt: altText } } });
        console.log("Updating alt text is not fully implemented in this demo.")
      }
    }, 500)
    return () => clearTimeout(handler)
  }, [altText, content, dispatch, elementId])

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Edit Image</h3>
      <div className="space-y-2">
        <Label htmlFor="alt-text">Alt Text (for SEO & Accessibility)</Label>
        <Input id="alt-text" value={altText} onChange={(e) => setAltText(e.target.value)} />
      </div>
      <Button className="w-full">
        <Upload className="mr-2 h-4 w-4" />
        Upload New Image
      </Button>
    </div>
  )
}
