"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Suggestion } from "@/data/suggestions"
import { Wand2, Check, TrendingUp, Info, ArrowRight } from "lucide-react"
import { SuggestionDetailsModal } from "./suggestion-details-modal"

interface SuggestionCardProps {
  suggestion: Suggestion
  onStatusChange: (id: string, status: Suggestion["status"]) => void
}

const categoryIcons = {
  Content: <Wand2 className="h-4 w-4" />,
  SEO: <TrendingUp className="h-4 w-4" />,
  Design: <Wand2 className="h-4 w-4" />,
  Conversion: <TrendingUp className="h-4 w-4" />,
}

export function SuggestionCard({ suggestion, onStatusChange }: SuggestionCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleApply = () => {
    // In a real app, this would trigger a more complex flow
    onStatusChange(suggestion.id, "applied")
    setTimeout(() => onStatusChange(suggestion.id, "tracking"), 3000)
  }

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
      >
        <Card className="flex flex-col h-full">
          <CardHeader>
            <div className="flex justify-between items-start gap-2">
              <CardTitle className="text-lg">{suggestion.title}</CardTitle>
              <Badge variant="secondary" className="flex items-center gap-1 shrink-0">
                {categoryIcons[suggestion.category]}
                {suggestion.category}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground pt-2">{suggestion.description}</p>
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="flex justify-between items-center text-sm">
              <Badge variant={suggestion.impact === "High" ? "destructive" : "outline"}>
                Impact: {suggestion.impact}
              </Badge>
              <Badge variant="outline">Difficulty: {suggestion.difficulty}</Badge>
            </div>
            {suggestion.status !== "pending" && suggestion.metrics && (
              <div className="mt-4 p-3 rounded-lg bg-soft-gray text-sm">
                <h4 className="font-semibold mb-2">Performance Impact</h4>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Before</p>
                    <p className="font-bold">{suggestion.metrics.before}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">After</p>
                    <p className="font-bold text-success-green">{suggestion.metrics.after}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Change</p>
                    <p className="font-bold text-success-green">{suggestion.metrics.change}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(true)}>
              <Info className="mr-2 h-4 w-4" />
              Details
            </Button>
            {suggestion.status === "pending" && (
              <Button size="sm" onClick={handleApply}>
                <Wand2 className="mr-2 h-4 w-4" />
                Apply with AI
              </Button>
            )}
            {suggestion.status === "applied" && (
              <Button size="sm" variant="secondary" disabled>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Check className="mr-2 h-4 w-4" />
                </motion.div>
                Applied
              </Button>
            )}
            {suggestion.status === "tracking" && (
              <Button size="sm" variant="outline" className="text-success-green border-success-green bg-transparent">
                <TrendingUp className="mr-2 h-4 w-4 animate-pulse" />
                Tracking
              </Button>
            )}
          </CardFooter>
        </Card>
      </motion.div>
      <SuggestionDetailsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} suggestion={suggestion} />
    </>
  )
}
