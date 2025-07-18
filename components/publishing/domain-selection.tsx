"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Globe, Crown, Check, AlertCircle, ArrowLeft, ArrowRight, Sparkles } from "lucide-react"
import { SubscriptionUpgradeModal } from "./subscription-upgrade-modal"
import type { DomainOption } from "@/lib/types/publishing"

interface DomainSelectionProps {
  selectedDomain: DomainOption | null
  onDomainSelect: (domain: DomainOption) => void
  onNext: () => void
  onPrevious: () => void
}

export function DomainSelection({ selectedDomain, onDomainSelect, onNext, onPrevious }: DomainSelectionProps) {
  const [customDomain, setCustomDomain] = useState("")
  const [sparkSubdomain, setSparkSubdomain] = useState("")
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [currentSubscription] = useState("free") // This would come from user context

  const sparkDomainOptions: DomainOption[] = [
    {
      type: "spark",
      domain: `${sparkSubdomain || "mybusiness"}.spark.com`,
      available: true,
      recommended: true,
    },
  ]

  const checkDomainAvailability = async (domain: string) => {
    setIsCheckingAvailability(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsCheckingAvailability(false)
    return Math.random() > 0.3 // 70% chance of being available
  }

  const handleSparkSubdomainChange = (value: string) => {
    const sanitized = value
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "")
      .slice(0, 30)
    setSparkSubdomain(sanitized)
  }

  const handleSelectSparkDomain = () => {
    if (sparkSubdomain) {
      onDomainSelect({
        type: "spark",
        domain: `${sparkSubdomain}.spark.com`,
        available: true,
      })
    }
  }

  const handleSelectCustomDomain = async () => {
    if (currentSubscription === "free") {
      setShowUpgradeModal(true)
      return
    }

    if (customDomain) {
      const available = await checkDomainAvailability(customDomain)
      onDomainSelect({
        type: "custom",
        domain: customDomain,
        available,
      })
    }
  }

  const canContinue = selectedDomain && selectedDomain.available

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-600" />
            Choose Your Domain
          </CardTitle>
          <p className="text-muted-foreground">Select how visitors will access your website on the internet.</p>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Spark Subdomain (Free) */}
        <Card
          className={`border-2 transition-colors ${
            selectedDomain?.type === "spark" ? "border-purple-500 bg-purple-50" : "border-gray-200"
          }`}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Spark Subdomain
              </CardTitle>
              <Badge className="bg-green-100 text-green-800">Free</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="spark-subdomain">Choose your subdomain</Label>
              <div className="flex items-center mt-1">
                <Input
                  id="spark-subdomain"
                  value={sparkSubdomain}
                  onChange={(e) => handleSparkSubdomainChange(e.target.value)}
                  placeholder="mybusiness"
                  className="rounded-r-none"
                />
                <div className="px-3 py-2 bg-gray-100 border border-l-0 rounded-r-md text-sm text-muted-foreground">
                  .spark.com
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Only letters, numbers, and hyphens allowed</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Check className="w-4 h-4" />
                Free forever
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Check className="w-4 h-4" />
                SSL certificate included
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Check className="w-4 h-4" />
                Global CDN delivery
              </div>
              <div className="flex items-center gap-2 text-sm text-orange-600">
                <AlertCircle className="w-4 h-4" />
                Includes Spark branding
              </div>
            </div>

            <Button
              onClick={handleSelectSparkDomain}
              disabled={!sparkSubdomain}
              variant={selectedDomain?.type === "spark" ? "default" : "outline"}
              className="w-full"
            >
              {selectedDomain?.type === "spark" ? "Selected" : "Select Spark Domain"}
            </Button>

            {selectedDomain?.type === "spark" && (
              <div className="p-3 bg-purple-100 rounded-lg">
                <p className="text-sm font-medium text-purple-800">Your website will be available at:</p>
                <p className="text-sm text-purple-600 font-mono">https://{selectedDomain.domain}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Custom Domain (Premium) */}
        <Card
          className={`border-2 transition-colors ${
            selectedDomain?.type === "custom" ? "border-purple-500 bg-purple-50" : "border-gray-200"
          }`}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Crown className="w-5 h-5 text-yellow-600" />
                Custom Domain
              </CardTitle>
              <Badge variant="outline" className="text-purple-600 border-purple-200">
                Premium
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="custom-domain">Your domain name</Label>
              <Input
                id="custom-domain"
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                placeholder="www.yourbusiness.com"
                className="mt-1"
              />
              <p className="text-xs text-muted-foreground mt-1">Enter the domain you own or want to purchase</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Check className="w-4 h-4" />
                Professional appearance
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Check className="w-4 h-4" />
                No Spark branding
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Check className="w-4 h-4" />
                Better SEO ranking
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <Check className="w-4 h-4" />
                SSL certificate included
              </div>
            </div>

            <Button
              onClick={handleSelectCustomDomain}
              disabled={!customDomain || isCheckingAvailability}
              variant={selectedDomain?.type === "custom" ? "default" : "outline"}
              className="w-full"
            >
              {isCheckingAvailability
                ? "Checking..."
                : selectedDomain?.type === "custom"
                  ? "Selected"
                  : currentSubscription === "free"
                    ? "Upgrade to Use"
                    : "Select Custom Domain"}
            </Button>

            {selectedDomain?.type === "custom" && (
              <div className={`p-3 rounded-lg ${selectedDomain.available ? "bg-green-100" : "bg-red-100"}`}>
                <p className={`text-sm font-medium ${selectedDomain.available ? "text-green-800" : "text-red-800"}`}>
                  {selectedDomain.available ? "Domain Available!" : "Domain Not Available"}
                </p>
                <p className={`text-sm ${selectedDomain.available ? "text-green-600" : "text-red-600"}`}>
                  {selectedDomain.available
                    ? `${selectedDomain.domain} is ready to use`
                    : `${selectedDomain.domain} is already taken or invalid`}
                </p>
              </div>
            )}

            {currentSubscription === "free" && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  Custom domains require a premium subscription starting at $29/month.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={onPrevious}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>

        <Button
          onClick={onNext}
          disabled={!canContinue}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        >
          Continue to Optimization
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Upgrade Modal */}
      <SubscriptionUpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        feature="custom domains"
      />
    </div>
  )
}
