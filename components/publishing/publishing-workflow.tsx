"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Circle, ArrowRight } from "lucide-react"
import { PrePublishReview } from "./pre-publish-review"
import { DomainSelection } from "./domain-selection"
import { OptimizationStep } from "./optimization-step"
import { DeploymentStep } from "./deployment-step"
import { SuccessStep } from "./success-step"
import type { PublishingStep, SEOSettings, SocialLinks, DomainOption } from "@/lib/types/publishing"

interface PublishingWorkflowProps {
  websiteData: any
}

export function PublishingWorkflow({ websiteData }: PublishingWorkflowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [seoSettings, setSeoSettings] = useState<SEOSettings>({
    title: websiteData.name || "",
    description: "",
    keywords: [],
  })
  const [socialLinks, setSocialLinks] = useState<SocialLinks>({})
  const [selectedDomain, setSelectedDomain] = useState<DomainOption | null>(null)
  const [deploymentUrl, setDeploymentUrl] = useState<string>("")

  const steps: PublishingStep[] = [
    {
      id: "review",
      title: "Pre-Publish Review",
      description: "Review your website and configure SEO settings",
      completed: currentStep > 0,
      current: currentStep === 0,
    },
    {
      id: "domain",
      title: "Domain Selection",
      description: "Choose your website domain",
      completed: currentStep > 1,
      current: currentStep === 1,
    },
    {
      id: "optimize",
      title: "Optimization",
      description: "Optimize your website for performance and SEO",
      completed: currentStep > 2,
      current: currentStep === 2,
    },
    {
      id: "deploy",
      title: "Deployment",
      description: "Deploy your website to the web",
      completed: currentStep > 3,
      current: currentStep === 3,
    },
    {
      id: "success",
      title: "Success",
      description: "Your website is live!",
      completed: currentStep > 4,
      current: currentStep === 4,
    },
  ]

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleDeploymentComplete = (url: string) => {
    setDeploymentUrl(url)
    handleNextStep()
  }

  return (
    <div className="space-y-8">
      {/* Progress Steps */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      step.completed
                        ? "bg-green-500 border-green-500 text-white"
                        : step.current
                          ? "bg-purple-500 border-purple-500 text-white"
                          : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {step.completed ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                  </div>
                  <div className="mt-2 text-center">
                    <div
                      className={`text-sm font-medium ${
                        step.current ? "text-purple-600" : step.completed ? "text-green-600" : "text-gray-500"
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-xs text-muted-foreground max-w-24">{step.description}</div>
                  </div>
                </div>
                {index < steps.length - 1 && <ArrowRight className="w-5 h-5 text-gray-400 mx-4 mt-[-2rem]" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Current Step Content */}
      <div className="min-h-[600px]">
        {currentStep === 0 && (
          <PrePublishReview
            websiteData={websiteData}
            seoSettings={seoSettings}
            socialLinks={socialLinks}
            onSeoSettingsChange={setSeoSettings}
            onSocialLinksChange={setSocialLinks}
            onNext={handleNextStep}
          />
        )}

        {currentStep === 1 && (
          <DomainSelection
            selectedDomain={selectedDomain}
            onDomainSelect={setSelectedDomain}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        )}

        {currentStep === 2 && (
          <OptimizationStep
            websiteData={websiteData}
            seoSettings={seoSettings}
            onNext={handleNextStep}
            onPrevious={handlePreviousStep}
          />
        )}

        {currentStep === 3 && (
          <DeploymentStep
            websiteData={websiteData}
            domain={selectedDomain}
            seoSettings={seoSettings}
            socialLinks={socialLinks}
            onDeploymentComplete={handleDeploymentComplete}
            onPrevious={handlePreviousStep}
          />
        )}

        {currentStep === 4 && (
          <SuccessStep websiteUrl={deploymentUrl} websiteName={websiteData.name} domain={selectedDomain} />
        )}
      </div>
    </div>
  )
}
