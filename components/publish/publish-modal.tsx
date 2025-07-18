"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CheckCircle, Loader2, Server, ImageIcon, FileCode, Shield } from "lucide-react"

const steps = [
  { name: "Optimizing images", icon: ImageIcon },
  { name: "Minifying assets", icon: FileCode },
  { name: "Running security checks", icon: Shield },
  { name: "Deploying to global network", icon: Server },
]

export function PublishModal({ onClose }: { onClose: () => void }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1
        }
        clearInterval(interval)
        setIsComplete(true)
        setTimeout(onClose, 2000)
        return prev
      })
    }, 1500)

    return () => clearInterval(interval)
  }, [onClose])

  return (
    <Dialog open={true} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">
            {isComplete ? "Published Successfully!" : "Publishing Your Site..."}
          </DialogTitle>
        </DialogHeader>
        <div className="py-8">
          {isComplete ? (
            <CheckCircle className="mx-auto h-24 w-24 text-success-green animate-scale-pulse" />
          ) : (
            <ul className="space-y-4">
              {steps.map((step, index) => (
                <li key={step.name} className="flex items-center gap-4">
                  <div className="w-6 h-6 flex items-center justify-center">
                    {currentStep > index ? (
                      <CheckCircle className="h-6 w-6 text-success-green" />
                    ) : currentStep === index ? (
                      <Loader2 className="h-6 w-6 animate-spin text-spark-purple" />
                    ) : (
                      <step.icon className="h-6 w-6 text-muted-foreground" />
                    )}
                  </div>
                  <span
                    className={
                      currentStep >= index ? "font-semibold text-charcoal" : "font-medium text-muted-foreground"
                    }
                  >
                    {step.name}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
