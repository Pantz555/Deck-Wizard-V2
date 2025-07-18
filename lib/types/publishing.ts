export interface PublishingStep {
  id: string
  title: string
  description: string
  completed: boolean
  current: boolean
}

export interface DomainOption {
  type: "spark" | "custom"
  domain: string
  available: boolean
  price?: number
  recommended?: boolean
}

export interface SEOSettings {
  title: string
  description: string
  keywords: string[]
  socialImage?: string
  favicon?: string
}

export interface SocialLinks {
  facebook?: string
  twitter?: string
  instagram?: string
  linkedin?: string
  youtube?: string
}

export interface WebsiteOptimization {
  performance: number
  seo: number
  accessibility: number
  mobile: number
  overall: number
}

export interface DeploymentStatus {
  status: "pending" | "building" | "deploying" | "success" | "error"
  progress: number
  message: string
  logs: string[]
  url?: string
}

export interface PublishedWebsite {
  id: string
  name: string
  domain: string
  status: "live" | "building" | "error"
  lastDeployed: Date
  visits: number
  performance: WebsiteOptimization
  subscription: "free" | "starter" | "professional" | "enterprise"
}

export interface SubscriptionTier {
  id: string
  name: string
  price: number
  interval: "month" | "year"
  features: string[]
  limits: {
    websites: number
    customDomains: boolean
    removeBranding: boolean
    analytics: boolean
    support: string
  }
  popular?: boolean
}
