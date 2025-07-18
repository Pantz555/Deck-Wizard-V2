"use client"

import { useState, useMemo } from "react"
import { suggestions as initialSuggestions, type Suggestion } from "@/data/suggestions"
import { SuggestionCard } from "@/components/optimize/suggestion-card"
import { FilterControls, type Filters } from "@/components/optimize/filter-controls"
import { AnimatePresence } from "framer-motion"

export default function OptimizePage() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>(initialSuggestions)
  const [filters, setFilters] = useState<Filters>({
    category: "All",
    difficulty: "All",
    impact: "All",
    status: "All",
  })

  const updateSuggestionStatus = (id: string, status: Suggestion["status"]) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status, metrics: s.metrics || { before: "N/A", after: "N/A" } } : s)),
    )
  }

  const filteredSuggestions = useMemo(() => {
    return suggestions.filter((s) => {
      const categoryMatch = filters.category === "All" || s.category === filters.category
      const difficultyMatch = filters.difficulty === "All" || s.difficulty === filters.difficulty
      const impactMatch = filters.impact === "All" || s.impact === filters.impact
      const statusMatch = filters.status === "All" || s.status === filters.status
      return categoryMatch && difficultyMatch && impactMatch && statusMatch
    })
  }, [suggestions, filters])

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-charcoal">AI Optimization Engine</h1>
        <p className="text-muted-foreground">Actionable insights to help your business grow.</p>
      </div>

      <FilterControls filters={filters} setFilters={setFilters} />

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredSuggestions.map((suggestion) => (
            <SuggestionCard key={suggestion.id} suggestion={suggestion} onStatusChange={updateSuggestionStatus} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
