"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Monitor, Tablet, Smartphone, Download, RefreshCw, Eye, EyeOff, Code } from 'lucide-react'
import type { GeneratedWebsite } from "@/lib/website-generation-engine"

interface LiveWebsitePreviewProps {
  website: GeneratedWebsite | null
  isGenerating: boolean
  onRegenerateSection: (sectionType: string) => void
  onToggleSectionVisibility: (sectionId: string) => void
  onExportWebsite: () => void
}

export function LiveWebsitePreview({
  website,
  isGenerating,
  onRegenerateSection,
  onToggleSectionVisibility,
  onExportWebsite
}: LiveWebsitePreviewProps) {
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const [showCode, setShowCode] = useState(false)

  if (isGenerating) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5 animate-spin" />
            Generating Your Website...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-96 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto"></div>
              <p className="text-lg font-medium text-purple-700">Creating your professional website...</p>
              <p className="text-sm text-muted-foreground">This will just take a moment</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!website) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Website Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
            <div className="text-center space-y-2">
              <Monitor className="w-12 h-12 text-gray-400 mx-auto" />
              <p className="text-lg font-medium text-gray-600">Your website will appear here</p>
              <p className="text-sm text-muted-foreground">Start describing your business to see the magic happen!</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const deviceStyles = {
    desktop: 'w-full h-full',
    tablet: 'w-3/4 h-full mx-auto',
    mobile: 'w-80 h-full mx-auto'
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            {website.metadata.title}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              Live Preview
            </Badge>
            <Button variant="outline" size="sm" onClick={onExportWebsite}>
              <Download className="w-4 h-4 mr-1" />
              Export
            </Button>
          </div>
        </div>
        
        {/* Device Preview Controls */}
        <div className="flex items-center gap-2">
          <Button
            variant={previewDevice === 'desktop' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setPreviewDevice('desktop')}
          >
            <Monitor className="w-4 h-4" />
          </Button>
          <Button
            variant={previewDevice === 'tablet' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setPreviewDevice('tablet')}
          >
            <Tablet className="w-4 h-4" />
          </Button>
          <Button
            variant={previewDevice === 'mobile' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setPreviewDevice('mobile')}
          >
            <Smartphone className="w-4 h-4" />
          </Button>
          <div className="ml-auto">
            <Button
              variant={showCode ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowCode(!showCode)}
            >
              <Code className="w-4 h-4 mr-1" />
              {showCode ? 'Preview' : 'Code'}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {showCode ? (
          <Tabs defaultValue="html" className="h-full">
            <TabsList className="mx-6 mt-4">
              <TabsTrigger value="html">HTML</TabsTrigger>
              <TabsTrigger value="css">CSS</TabsTrigger>
            </TabsList>
            <TabsContent value="html" className="px-6 pb-6">
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-auto h-96 text-sm">
                <code>{website.html}</code>
              </pre>
            </TabsContent>
            <TabsContent value="css" className="px-6 pb-6">
              <pre className="bg-gray-900 text-blue-400 p-4 rounded-lg overflow-auto h-96 text-sm">
                <code>{website.css}</code>
              </pre>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="p-6">
            <div className={`${deviceStyles[previewDevice]} border rounded-lg overflow-hidden bg-white shadow-lg`}>
              <iframe
                srcDoc={`
                  <html>
                    <head>
                      <style>${website.css}</style>
                      <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    </head>
                    <body>
                      ${website.html.split('<body>')[1]?.split('</body>')[0] || ''}
                    </body>
                  </html>
                `}
                className="w-full h-96 border-0"
                title="Website Preview"
              />
            </div>

            {/* Section Controls */}
            <div className="mt-6 space-y-4">
              <h4 className="font-semibold">Website Sections</h4>
              <div className="grid grid-cols-2 gap-2">
                {website.sections.map((section) => (
                  <div key={section.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onToggleSectionVisibility(section.id)}
                      >
                        {section.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </Button>
                      <span className="text-sm font-medium">{section.title}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onRegenerateSection(section.type)}
                    >
                      <RefreshCw className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
