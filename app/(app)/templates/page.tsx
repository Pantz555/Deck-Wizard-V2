"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { templates, type Template } from "@/data/templates"
import { FilterSidebar, type Filters } from "@/components/templates/filter-sidebar"
import { TemplateCard } from "@/components/templates/template-card"
import { PreviewModal } from "@/components/templates/preview-modal"

export default function TemplatesPage() {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    categories: [],
    styles: [],
    features: [],
  })
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const searchMatch =
        filters.search.length === 0 ||
        template.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        template.description.toLowerCase().includes(filters.search.toLowerCase())

      const categoryMatch = filters.categories.length === 0 || filters.categories.includes(template.category)

      const styleMatch = filters.styles.length === 0 || filters.styles.includes(template.style)

      const featureMatch =
        filters.features.length === 0 || filters.features.every((feature) => template.features.includes(feature))

      return searchMatch && categoryMatch && styleMatch && featureMatch
    })
  }, [filters])

  return (
    <div className="flex h-full">
      <FilterSidebar filters={filters} setFilters={setFilters} />
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-charcoal">Website Templates</h1>
          <p className="text-muted-foreground">
            Choose a starting point for your magical new website. Found {filteredTemplates.length} templates.
          </p>
        </div>
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} onPreview={() => setSelectedTemplate(template)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </main>
      <PreviewModal template={selectedTemplate} onClose={() => setSelectedTemplate(null)} />
    </div>
  )
}
