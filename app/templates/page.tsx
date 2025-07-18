"use client"

import { useState, useMemo } from "react"
import { NavigationHeader } from "@/components/layout/navigation-header"
import { FilterSidebar, type Filters } from "@/components/templates/filter-sidebar"
import { TemplateCard } from "@/components/templates/template-card"
import { PreviewModal } from "@/components/templates/preview-modal"
import { templates, type Template } from "@/data/templates"
import { Frown } from "lucide-react"

export default function TemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [filters, setFilters] = useState<Filters>({
    search: "",
    categories: [],
    styles: [],
    features: [],
  })

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const searchMatch =
        filters.search.toLowerCase() === "" ||
        template.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        template.description.toLowerCase().includes(filters.search.toLowerCase())

      const categoryMatch =
        filters.categories.length === 0 || filters.categories.some((cat) => template.tags.includes(cat))

      const styleMatch = filters.styles.length === 0 || filters.styles.some((style) => template.tags.includes(style))

      const featureMatch =
        filters.features.length === 0 || filters.features.some((feature) => template.tags.includes(feature))

      return searchMatch && categoryMatch && styleMatch && featureMatch
    })
  }, [filters])

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <NavigationHeader />
      <div className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Website Templates</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mt-4">
            Choose from professionally designed templates to kickstart your project.
          </p>
        </header>
        <div className="flex flex-col lg:flex-row gap-8">
          <FilterSidebar filters={filters} setFilters={setFilters} />
          <main className="flex-1">
            {filteredTemplates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredTemplates.map((template) => (
                  <TemplateCard key={template.id} template={template} onPreview={() => setSelectedTemplate(template)} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center h-full bg-white rounded-lg p-12">
                <Frown className="w-16 h-16 text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-800">No Templates Found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your filters to find what you're looking for.</p>
              </div>
            )}
          </main>
        </div>
      </div>
      <PreviewModal template={selectedTemplate} onClose={() => setSelectedTemplate(null)} />
    </div>
  )
}
