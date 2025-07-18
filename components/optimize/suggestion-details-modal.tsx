"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { Suggestion } from "@/data/suggestions"
import { CheckCircle } from "lucide-react"

interface SuggestionDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  suggestion: Suggestion
}

export function SuggestionDetailsModal({ isOpen, onClose, suggestion }: SuggestionDetailsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{suggestion.title}</DialogTitle>
          <DialogDescription>{suggestion.description}</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <h3 className="font-semibold mb-3">Implementation Steps</h3>
          <ol className="space-y-3">
            {suggestion.implementationSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-spark-purple text-white flex items-center justify-center text-xs font-bold mt-1">
                  {index + 1}
                </div>
                <p className="text-muted-foreground">{step}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="p-4 rounded-lg bg-magic-shimmer/50">
          <h4 className="font-semibold flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-success-green" />
            Expected Outcome
          </h4>
          <p className="text-sm text-muted-foreground mt-2">
            Applying this suggestion is expected to have a{" "}
            <span className="font-bold text-charcoal">{suggestion.impact.toLowerCase()} impact</span> on your website's{" "}
            <span className="font-bold text-charcoal">{suggestion.category.toLowerCase()} performance</span>.
          </p>
        </div>
        <div className="flex justify-end pt-4">
          <Button onClick={onClose}>Got it</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
