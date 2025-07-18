"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Eye, Share2, ArrowRight, Search } from "lucide-react"
import type { SEOSettings, SocialLinks } from "@/lib/types/publishing"

interface PrePublishReviewProps {
  websiteData: any
  seoSettings: SEOSettings
  socialLinks: SocialLinks
  onSeoSettingsChange: (settings: SEOSettings) => void
  onSocialLinksChange: (links: SocialLinks) => void
  onNext: () => void
}

export function PrePublishReview({
  websiteData,
  seoSettings,
  socialLinks,
  onSeoSettingsChange,
  onSocialLinksChange,
  onNext,
}: PrePublishReviewProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "seo" | "social">("preview")

  const handleSeoChange = (field: keyof SEOSettings, value: any) => {
    onSeoSettingsChange({
      ...seoSettings,
      [field]: value,
    })
  }

  const handleSocialChange = (platform: keyof SocialLinks, value: string) => {
    onSocialLinksChange({
      ...socialLinks,
      [platform]: value,
    })
  }

  const isComplete = seoSettings.title && seoSettings.description

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-purple-600" />
            Pre-Publish Review
          </CardTitle>
          <p className="text-muted-foreground">
            Review your website and configure important settings before publishing.
          </p>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Website Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Website Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg overflow-hidden bg-white">
              {/* Mock Website Preview */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 text-center">
                <h1 className="text-2xl font-bold mb-2">{websiteData.content?.hero?.title || websiteData.name}</h1>
                <p className="opacity-90">{websiteData.content?.hero?.subtitle || "Welcome to our website"}</p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h2 className="text-lg font-semibold mb-2">About Us</h2>
                  <p className="text-muted-foreground text-sm">
                    {websiteData.content?.about?.content || "Learn more about our business and what we do."}
                  </p>
                </div>

                {websiteData.content?.services && (
                  <div>
                    <h2 className="text-lg font-semibold mb-2">Our Services</h2>
                    <div className="grid grid-cols-1 gap-2">
                      {websiteData.content.services.slice(0, 3).map((service: any, index: number) => (
                        <div key={index} className="p-3 bg-gray-50 rounded">
                          <h3 className="font-medium text-sm">{service.name}</h3>
                          <p className="text-xs text-muted-foreground">{service.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Configuration Tabs */}
        <div className="space-y-4">
          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab("seo")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                activeTab === "seo" ? "bg-white text-purple-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Search className="w-4 h-4" />
              SEO Settings
            </button>
            <button
              onClick={() => setActiveTab("social")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                activeTab === "social" ? "bg-white text-purple-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Share2 className="w-4 h-4" />
              Social Links
            </button>
          </div>

          {/* SEO Settings Tab */}
          {activeTab === "seo" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  SEO Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="seo-title">Page Title *</Label>
                  <Input
                    id="seo-title"
                    value={seoSettings.title}
                    onChange={(e) => handleSeoChange("title", e.target.value)}
                    placeholder="Enter your website title"
                    className="mt-1"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Recommended: 50-60 characters</p>
                </div>

                <div>
                  <Label htmlFor="seo-description">Meta Description *</Label>
                  <Textarea
                    id="seo-description"
                    value={seoSettings.description}
                    onChange={(e) => handleSeoChange("description", e.target.value)}
                    placeholder="Describe your website in 1-2 sentences"
                    className="mt-1"
                    rows={3}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Recommended: 150-160 characters</p>
                </div>

                <div>
                  <Label htmlFor="seo-keywords">Keywords (comma-separated)</Label>
                  <Input
                    id="seo-keywords"
                    value={seoSettings.keywords?.join(", ") || ""}
                    onChange={(e) =>
                      handleSeoChange(
                        "keywords",
                        e.target.value
                          .split(",")
                          .map((k) => k.trim())
                          .filter(Boolean),
                      )
                    }
                    placeholder="restaurant, food, dining, local"
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Social Links Tab */}
          {activeTab === "social" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Social Media Links
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="facebook">Facebook</Label>
                  <Input
                    id="facebook"
                    value={socialLinks.facebook || ""}
                    onChange={(e) => handleSocialChange("facebook", e.target.value)}
                    placeholder="https://facebook.com/yourpage"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="instagram">Instagram</Label>
                  <Input
                    id="instagram"
                    value={socialLinks.instagram || ""}
                    onChange={(e) => handleSocialChange("instagram", e.target.value)}
                    placeholder="https://instagram.com/youraccount"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="twitter">Twitter</Label>
                  <Input
                    id="twitter"
                    value={socialLinks.twitter || ""}
                    onChange={(e) => handleSocialChange("twitter", e.target.value)}
                    placeholder="https://twitter.com/youraccount"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="linkedin">LinkedIn</Label>
                  <Input
                    id="linkedin"
                    value={socialLinks.linkedin || ""}
                    onChange={(e) => handleSocialChange("linkedin", e.target.value)}
                    placeholder="https://linkedin.com/company/yourcompany"
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {isComplete ? (
            <Badge className="bg-green-100 text-green-800">Ready to Continue</Badge>
          ) : (
            <Badge variant="outline" className="text-orange-600 border-orange-200">
              Complete Required Fields
            </Badge>
          )}
        </div>

        <Button
          onClick={onNext}
          disabled={!isComplete}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          Continue to Domain Selection
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
