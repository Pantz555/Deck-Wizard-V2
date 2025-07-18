"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Search } from "lucide-react"

export interface Filters {
  search: string
  categories: string[]
  styles: string[]
  features: string[]
}

interface FilterSidebarProps {
  filters: Filters
  setFilters: (filters: Filters | ((prev: Filters) => Filters)) => void
}

const categories = ["Services", "Retail", "Restaurant", "Tech", "Portfolio"]
const styles = ["Modern", "Minimalist", "Bold", "Classic"]
const features = ["E-commerce", "Blog", "Booking", "Portfolio"]

export function FilterSidebar({ filters, setFilters }: FilterSidebarProps) {
  const handleCheckboxChange = (type: keyof Omit<Filters, "search">, value: string) => {
    setFilters((prevFilters) => {
      const currentValues = prevFilters[type] as string[]
      const newValues = currentValues.includes(value)
        ? currentValues.filter((v) => v !== value)
        : [...currentValues, value]
      return { ...prevFilters, [type]: newValues }
    })
  }

  return (
    <aside className="w-full lg:w-72 lg:border-r lg:p-6 lg:bg-white rounded-lg lg:rounded-none p-4 bg-gray-100 lg:bg-transparent">
      <h2 className="text-xl font-semibold mb-4">Filters</h2>
      <div className="space-y-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            className="pl-10 bg-white"
            value={filters.search}
            onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
          />
        </div>
        <FilterGroup
          title="Category"
          items={categories}
          type="categories"
          filters={filters}
          onChange={handleCheckboxChange}
        />
        <FilterGroup title="Style" items={styles} type="styles" filters={filters} onChange={handleCheckboxChange} />
        <FilterGroup
          title="Features"
          items={features}
          type="features"
          filters={filters}
          onChange={handleCheckboxChange}
        />
      </div>
    </aside>
  )
}

interface FilterGroupProps {
  title: string
  items: string[]
  type: keyof Omit<Filters, "search">
  filters: Filters
  onChange: (type: keyof Omit<Filters, "search">, value: string) => void
}

function FilterGroup({ title, items, type, filters, onChange }: FilterGroupProps) {
  return (
    <div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item} className="flex items-center space-x-2">
            <Checkbox
              id={`${type}-${item}`}
              checked={(filters[type] as string[]).includes(item)}
              onCheckedChange={() => onChange(type, item)}
            />
            <Label htmlFor={`${type}-${item}`} className="font-normal cursor-pointer">
              {item}
            </Label>
          </div>
        ))}
      </div>
    </div>
  )
}
