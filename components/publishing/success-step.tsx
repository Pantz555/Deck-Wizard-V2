"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Confetti } from "@/components/ui/confetti"
import {
  CheckCircle,
  ExternalLink,
  Copy,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  BarChart3,
  Settings,
  Globe,
} from "lucide-react"
import type { DomainOption } from "@/lib/types/publishing"

interface SuccessStepProps {
  websiteUrl: string
  websiteName: string
  domain: DomainOption | null
}

export function SuccessStep({ websiteUrl, websiteName, domain }: SuccessStepProps) {
  const [showConfetti, setShowConfetti] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(websiteUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(websiteUrl)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(websiteUrl)}&text=${encodeURIComponent(`Check out my new website: ${websiteName}`)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(websiteUrl)}`,
    email: `mailto:?subject=${encodeURIComponent(`Check out my new website: ${websiteName}`)}&body=${encodeURIComponent(`I just launched my new website using Spark! Check it out: ${websiteUrl}`)}`,
  }

  const openShareUrl = (platform: keyof typeof shareUrls) => {
    window.open(shareUrls[platform], "_blank", "width=600,height=400")
  }

  return (
    <div className="space-y-6">
      {showConfetti && <Confetti />}

      {/* Success Header */}
      <Card className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl text-green-800">🎉 Congratulations! Your Website is Live!</CardTitle>
          <p className="text-green-700">
            <strong>{websiteName}</strong> has been successfully deployed and is now accessible to the world.
          </p>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Website Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-purple-600" />
              Your Live Website
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Website URL</span>
                <Badge className="bg-green-100 text-green-800">Live</Badge>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 font-mono text-sm bg-white p-2 rounded border">{websiteUrl}</div>
                <Button size="sm" variant="outline" onClick={copyToClipboard} className="flex-shrink-0 bg-transparent">
                  {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Domain Type:</span>
                <span className="font-medium capitalize">
                  {domain?.type === "spark" ? "Spark Subdomain" : "Custom Domain"}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">SSL Certificate:</span>
                <span className="text-green-600 font-medium">✓ Enabled</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Global CDN:</span>
                <span className="text-green-600 font-medium">✓ Active</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Mobile Optimized:</span>
                <span className="text-green-600 font-medium">✓ Yes</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button asChild className="flex-1">
                <a href={websiteUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Website
                </a>
              </Button>
              <Button variant="outline" onClick={copyToClipboard}>
                {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Share Your Website */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Share2 className="w-5 h-5 text-purple-600" />
              Share Your Website
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Let the world know about your new website! Share it on social media or send it to friends and family.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => openShareUrl("facebook")} className="flex items-center gap-2">
                <Facebook className="w-4 h-4 text-blue-600" />
                Facebook
              </Button>
              <Button variant="outline" onClick={() => openShareUrl("twitter")} className="flex items-center gap-2">
                <Twitter className="w-4 h-4 text-blue-400" />
                Twitter
              </Button>
              <Button variant="outline" onClick={() => openShareUrl("linkedin")} className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-blue-700" />
                LinkedIn
              </Button>
              <Button variant="outline" onClick={() => openShareUrl("email")} className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-600" />
                Email
              </Button>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                💡 <strong>Pro Tip:</strong> Share your website on social media to drive traffic and let people know
                about your business!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
          <p className="text-muted-foreground">
            Your website is live! Here are some recommended next steps to maximize your online presence.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-4 h-4 text-purple-600" />
                </div>
                <h3 className="font-medium">Monitor Analytics</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Track your website's performance and visitor behavior.
              </p>
              <Button size="sm" variant="outline" className="w-full bg-transparent">
                View Analytics
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Settings className="w-4 h-4 text-purple-600" />
                </div>
                <h3 className="font-medium">Customize Further</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Make additional changes to your website design and content.
              </p>
              <Button size="sm" variant="outline" className="w-full bg-transparent">
                Edit Website
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Globe className="w-4 h-4 text-purple-600" />
                </div>
                <h3 className="font-medium">SEO Optimization</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Improve your search engine rankings and visibility.</p>
              <Button size="sm" variant="outline" className="w-full bg-transparent">
                SEO Tools
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Final Actions */}
      <div className="flex justify-center">
        <Button
          asChild
          size="lg"
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          <a href="/dashboard">Go to Dashboard</a>
        </Button>
      </div>
    </div>
  )
}
