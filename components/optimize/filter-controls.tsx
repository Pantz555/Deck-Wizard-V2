"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export interface Filters {
  category: string
  difficulty: string
  impact: string
  status: string
}

interface FilterControlsProps {
  filters: Filters
  setFilters: (filters: Filters) => void
}

export function FilterControls({ filters, setFilters }: FilterControlsProps) {
  const handleFilterChange = (type: keyof Filters, value: string) => {
    setFilters({ ...filters, [type]: value })
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 border rounded-lg bg-warm-white">
      <FilterSelect
        label="Category"
        value={filters.category}
        onValueChange={(value) => handleFilterChange("category", value)}
        items={["All", "Content", "SEO", "Design", "Conversion"]}
      />
      <FilterSelect
        label="Difficulty"
        value={filters.difficulty}
        onValueChange={(value) => handleFilterChange("difficulty", value)}
        items={["All", "Easy", "Medium", "Hard"]}
      />
      <FilterSelect
        label="Impact"
        value={filters.impact}
        onValueChange={(value) => handleFilterChange("impact", value)}
        items={["All", "High", "Medium", "Low"]}
      />
      <FilterSelect
        label="Status"
        value={filters.status}
        onValueChange={(value) => handleFilterChange("status", value)}
        items={["All", "pending", "applied", "tracking"]}
      />
    </div>
  )
}

interface FilterSelectProps {
  label: string
  value: string
  onValueChange: (value: string) => void
  items: string[]
}

function FilterSelect({ label, value, onValueChange, items }: FilterSelectProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger>
          <SelectValue placeholder={`Filter by ${label}`} />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
