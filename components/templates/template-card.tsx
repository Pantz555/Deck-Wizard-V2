"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { Template } from "@/data/templates"
import { Eye, Code } from "lucide-react"

interface TemplateCardProps {
  template: Template
  onPreview: () => void
}

export function TemplateCard({ template, onPreview }: TemplateCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col">
      <CardHeader className="p-0">
        <div className="relative aspect-video">
          <Image src={template.imageUrl || "/placeholder.svg"} alt={template.name} fill className="object-cover" />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg">{template.name}</CardTitle>
        <CardDescription className="mt-1 text-sm">{template.description}</CardDescription>
        <div className="flex flex-wrap gap-2 mt-3">
          {template.tags.map((tag) => (
            <span key={tag} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 flex gap-2">
        <Button onClick={onPreview} className="w-full">
          <Eye className="mr-2 h-4 w-4" /> Preview
        </Button>
        <Button variant="outline" className="w-full bg-transparent">
          <Code className="mr-2 h-4 w-4" /> Use
        </Button>
      </CardFooter>
    </Card>
  )
}
