"use client"
import { Button } from "@/components/ui/button"
import type { WebsiteData } from "@/hooks/use-ai-website-builder"

interface WebsitePreviewProps {
  websiteData: WebsiteData
}

export function WebsitePreview({ websiteData }: WebsitePreviewProps) {
  return (
    <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
      {/* Mock Browser Header */}
      <div className="bg-gray-100 px-4 py-2 border-b">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
          <div className="bg-white rounded px-3 py-1 text-xs text-gray-600 flex-1">yourwebsite.com</div>
        </div>
      </div>

      {/* Website Content */}
      <div className="p-6 space-y-6">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-gray-900">{websiteData.hero.title}</h1>
          <p className="text-gray-600">{websiteData.hero.subtitle}</p>
          <Button className="bg-purple-600 hover:bg-purple-700">{websiteData.hero.ctaText}</Button>
        </div>

        {/* About Section */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-900">{websiteData.about.title}</h2>
          <p className="text-sm text-gray-600">{websiteData.about.content}</p>
        </div>

        {/* Services Section */}
        {websiteData.services.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Our Services</h2>
            <div className="grid grid-cols-1 gap-3">
              {websiteData.services.map((service, index) => (
                <div key={index} className="border rounded p-3">
                  <h3 className="font-medium text-sm">{service.title}</h3>
                  <p className="text-xs text-gray-600 mt-1">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact Section */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-900">Contact Us</h2>
          <div className="text-sm text-gray-600 space-y-1">
            {websiteData.contact.phone && <p>Phone: {websiteData.contact.phone}</p>}
            {websiteData.contact.email && <p>Email: {websiteData.contact.email}</p>}
            {websiteData.contact.address && <p>Address: {websiteData.contact.address}</p>}
            {!websiteData.contact.phone && !websiteData.contact.email && !websiteData.contact.address && (
              <p>Contact information will be added based on your business details.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
