export interface Integration {
  id: "google-analytics" | "some-crm" | "commerce-engine"
  name: string
  description: string
  category: "Analytics" | "Marketing" | "E-commerce"
  logo: string
  isConnected: boolean
  apiKey?: string
}

export interface Deployment {
  id: string
  timestamp: string
  status: "Success" | "Failed" | "Rolled Back"
  commit: string
  author: string
}

export const integrations: Integration[] = [
  {
    id: "google-analytics",
    name: "Google Analytics",
    description: "Track website traffic and user behavior with the industry-standard analytics platform.",
    category: "Analytics",
    logo: "/placeholder.svg?width=40&height=40",
    isConnected: true,
    apiKey: "G-XXXXXXXXXX",
  },
  {
    id: "some-crm",
    name: "Marketing CRM",
    description: "Sync your contacts and leads with your favorite marketing CRM.",
    category: "Marketing",
    logo: "/placeholder.svg?width=40&height=40",
    isConnected: false,
  },
  {
    id: "commerce-engine",
    name: "Commerce Engine",
    description: "Enable online sales by connecting a powerful e-commerce backend.",
    category: "E-commerce",
    logo: "/placeholder.svg?width=40&height=40",
    isConnected: false,
  },
]

export const deploymentHistory: Deployment[] = [
  {
    id: "dpl_1",
    timestamp: "2023-10-27T10:00:00Z",
    status: "Success",
    commit: "feat: update hero section text",
    author: "User Name",
  },
  {
    id: "dpl_2",
    timestamp: "2023-10-26T15:30:00Z",
    status: "Success",
    commit: "fix: correct typo in services",
    author: "User Name",
  },
  {
    id: "dpl_3",
    timestamp: "2023-10-25T11:00:00Z",
    status: "Rolled Back",
    commit: "refactor: change button styles",
    author: "User Name",
  },
]
