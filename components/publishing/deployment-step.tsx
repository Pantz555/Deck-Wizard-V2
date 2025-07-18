"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Rocket, Server, Globe, Shield, CheckCircle, Loader2, ArrowLeft, AlertTriangle } from "lucide-react"
import type { DeploymentStatus, DomainOption, SEOSettings, SocialLinks } from "@/lib/types/publishing"

interface DeploymentStepProps {
  websiteData: any
  domain: DomainOption | null
  seoSettings: SEOSettings
  socialLinks: SocialLinks
  onDeploymentComplete: (url: string) => void
  onPrevious: () => void
}

export function DeploymentStep({
  websiteData,
  domain,
  seoSettings,
  socialLinks,
  onDeploymentComplete,
  onPrevious,
}: DeploymentStepProps) {
  const [deploymentStatus, setDeploymentStatus] = useState<DeploymentStatus>({
    status: "pending",
    progress: 0,
    message: "Preparing deployment...",
    logs: [],
  })

  const deploymentSteps = [
    { name: "Building website", duration: 3000 },
    { name: "Optimizing assets", duration: 2000 },
    { name: "Configuring SSL", duration: 2500 },
    { name: "Setting up CDN", duration: 2000 },
    { name: "Final deployment", duration: 1500 },
  ]

  useEffect(() => {
    startDeployment()
  }, [])

  const startDeployment = async () => {
    setDeploymentStatus((prev) => ({
      ...prev,
      status: "building",
      message: "Starting deployment process...",
      logs: ["🚀 Deployment initiated", `📦 Building ${websiteData.name}`, `🌐 Target domain: ${domain?.domain}`],
    }))

    let totalProgress = 0
    const progressIncrement = 100 / deploymentSteps.length

    for (let i = 0; i < deploymentSteps.length; i++) {
      const step = deploymentSteps[i]

      setDeploymentStatus((prev) => ({
        ...prev,
        message: step.name,
        logs: [...prev.logs, `⏳ ${step.name}...`],
      }))

      await new Promise((resolve) => setTimeout(resolve, step.duration))

      totalProgress += progressIncrement
      setDeploymentStatus((prev) => ({
        ...prev,
        progress: Math.min(totalProgress, 100),
        logs: [...prev.logs, `✅ ${step.name} completed`],
      }))
    }

    // Simulate final deployment
    const finalUrl =
      domain?.type === "spark" ? `https://${domain.domain}` : `https://${domain?.domain || "example.spark.com"}`

    setDeploymentStatus({
      status: "success",
      progress: 100,
      message: "Deployment successful!",
      logs: [
        "🚀 Deployment initiated",
        `📦 Building ${websiteData.name}`,
        `🌐 Target domain: ${domain?.domain}`,
        "⏳ Building website...",
        "✅ Building website completed",
        "⏳ Optimizing assets...",
        "✅ Optimizing assets completed",
        "⏳ Configuring SSL...",
        "✅ Configuring SSL completed",
        "⏳ Setting up CDN...",
        "✅ Setting up CDN completed",
        "⏳ Final deployment...",
        "✅ Final deployment completed",
        `🎉 Website is now live at ${finalUrl}`,
      ],
      url: finalUrl,
    })

    // Auto-advance to success step after a brief delay
    setTimeout(() => {
      onDeploymentComplete(finalUrl)
    }, 2000)
  }

  const getStatusIcon = () => {
    switch (deploymentStatus.status) {
      case "pending":
        return <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
      case "building":
        return <Loader2 className="w-5 h-5 animate-spin text-purple-600" />
      case "deploying":
        return <Loader2 className="w-5 h-5 animate-spin text-orange-600" />
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "error":
        return <AlertTriangle className="w-5 h-5 text-red-600" />
      default:
        return <Loader2 className="w-5 h-5 animate-spin" />
    }
  }

  const getStatusColor = () => {
    switch (deploymentStatus.status) {
      case "success":
        return "text-green-600"
      case "error":
        return "text-red-600"
      default:
        return "text-purple-600"
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-purple-600" />
            Deploying Your Website
          </CardTitle>
          <p className="text-muted-foreground">
            We're deploying your website to the web. This process usually takes 1-2 minutes.
          </p>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Deployment Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              {getStatusIcon()}
              Deployment Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={`font-medium ${getStatusColor()}`}>{deploymentStatus.message}</span>
                <Badge variant={deploymentStatus.status === "success" ? "default" : "secondary"}>
                  {deploymentStatus.status === "success" ? "Complete" : "In Progress"}
                </Badge>
              </div>
              <Progress value={deploymentStatus.progress} className="h-3" />
              <div className="text-sm text-muted-foreground">{deploymentStatus.progress}%</div>
            </div>

            {/* Deployment Summary */}
            <div className="space-y-3">
              <h4 className="font-medium">Deployment Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Website:</span>
                  <span className="font-medium">{websiteData.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Domain:</span>
                  <span className="font-medium">{domain?.domain}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">SSL:</span>
                  <span className="text-green-600 flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Enabled
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">CDN:</span>
                  <span className="text-green-600 flex items-center gap-1">
                    <Globe className="w-3 h-3" />
                    Global
                  </span>
                </div>
              </div>
            </div>

            {deploymentStatus.url && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 text-green-800 font-medium mb-2">
                  <CheckCircle className="w-4 h-4" />
                  Website is Live!
                </div>
                <p className="text-sm text-green-700 mb-2">Your website is now accessible at:</p>
                <div className="font-mono text-sm bg-white p-2 rounded border">{deploymentStatus.url}</div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Deployment Logs */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Server className="w-5 h-5" />
              Deployment Logs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-96 overflow-y-auto">
              {deploymentStatus.logs.map((log, index) => (
                <div key={index} className="mb-1">
                  <span className="text-gray-500">[{new Date().toLocaleTimeString()}]</span> {log}
                </div>
              ))}
              {deploymentStatus.status !== "success" && deploymentStatus.status !== "error" && (
                <div className="flex items-center gap-2 text-yellow-400">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  Processing...
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={deploymentStatus.status === "building" || deploymentStatus.status === "deploying"}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>

        {deploymentStatus.status === "success" && (
          <Button
            onClick={() => onDeploymentComplete(deploymentStatus.url!)}
            className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            View Live Website
            <Rocket className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  )
}
