import type { SubscriptionTier } from "@/lib/types/publishing"

export const subscriptionTiers: SubscriptionTier[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    interval: "month",
    features: [
      "Spark subdomain (yourname.spark.com)",
      "AI website generation",
      "Basic templates",
      "Mobile responsive",
      "Community support",
      "Spark branding",
    ],
    limits: {
      websites: 1,
      customDomains: false,
      removeBranding: false,
      analytics: false,
      support: "community",
    },
  },
  {
    id: "starter",
    name: "Starter",
    price: 29,
    interval: "month",
    features: [
      "Custom domain connection",
      "Remove Spark branding",
      "Advanced templates",
      "Basic analytics",
      "Email support",
      "SSL certificate included",
    ],
    limits: {
      websites: 3,
      customDomains: true,
      removeBranding: true,
      analytics: true,
      support: "email",
    },
    popular: true,
  },
  {
    id: "professional",
    name: "Professional",
    price: 79,
    interval: "month",
    features: [
      "Up to 10 websites",
      "Advanced customization",
      "Detailed analytics",
      "SEO optimization tools",
      "Priority support",
      "A/B testing",
    ],
    limits: {
      websites: 10,
      customDomains: true,
      removeBranding: true,
      analytics: true,
      support: "priority",
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 149,
    interval: "month",
    features: [
      "Unlimited websites",
      "White-label options",
      "API access",
      "Custom integrations",
      "Dedicated support",
      "Advanced features",
    ],
    limits: {
      websites: -1, // unlimited
      customDomains: true,
      removeBranding: true,
      analytics: true,
      support: "dedicated",
    },
  },
]
