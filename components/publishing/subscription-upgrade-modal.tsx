"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Crown, Sparkles, X } from "lucide-react"
import { subscriptionTiers } from "@/data/subscription-tiers"

interface SubscriptionUpgradeModalProps {
  isOpen: boolean
  onClose: () => void
  feature: string
}

export function SubscriptionUpgradeModal({ isOpen, onClose, feature }: SubscriptionUpgradeModalProps) {
  const [selectedTier, setSelectedTier] = useState("starter")

  const handleUpgrade = () => {
    // In a real app, this would integrate with your payment processor
    console.log(`Upgrading to ${selectedTier} plan`)
    // For demo purposes, we'll just close the modal
    onClose()
  }

  const recommendedTiers = subscriptionTiers.filter((tier) => tier.id !== "free")

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-600" />
            Upgrade Required for {feature}
          </DialogTitle>
          <Button variant="ghost" size="sm" onClick={onClose} className="absolute right-4 top-4">
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          <div className="text-center">
            <p className="text-muted-foreground">
              To use <strong>{feature}</strong>, you'll need to upgrade to a premium plan. Choose the plan that best
              fits your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {recommendedTiers.map((tier) => (
              <Card
                key={tier.id}
                className={`cursor-pointer transition-all ${
                  selectedTier === tier.id ? "border-purple-500 bg-purple-50" : "border-gray-200 hover:border-gray-300"
                } ${tier.popular ? "ring-2 ring-purple-200" : ""}`}
                onClick={() => setSelectedTier(tier.id)}
              >
                <CardHeader className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    {tier.popular && (
                      <Badge className="bg-purple-100 text-purple-800">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Popular
                      </Badge>
                    )}
                  </div>
                  <div className="text-3xl font-bold">
                    ${tier.price}
                    <span className="text-sm font-normal text-muted-foreground">/{tier.interval}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-blue-900 mb-1">14-Day Money-Back Guarantee</h3>
                <p className="text-sm text-blue-700">
                  Try any premium plan risk-free. If you're not completely satisfied within 14 days, we'll refund your
                  money, no questions asked.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Maybe Later
            </Button>
            <Button
              onClick={handleUpgrade}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Upgrade to {recommendedTiers.find((t) => t.id === selectedTier)?.name} - $
              {recommendedTiers.find((t) => t.id === selectedTier)?.price}/month
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
