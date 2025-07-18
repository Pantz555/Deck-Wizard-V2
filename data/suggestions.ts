export interface Suggestion {
  id: string
  title: string
  description: string
  category: "Content" | "SEO" | "Design" | "Conversion"
  difficulty: "Easy" | "Medium" | "Hard"
  impact: "High" | "Medium" | "Low"
  status: "pending" | "applied" | "tracking"
  implementationSteps: string[]
  metrics?: {
    before: string
    after: string
    change: string
  }
}

export const suggestions: Suggestion[] = [
  {
    id: "seo-1",
    title: "Add Alt Text to Homepage Images",
    description: "Improve accessibility and SEO by adding descriptive alt text to 5 images on your homepage.",
    category: "SEO",
    difficulty: "Easy",
    impact: "Medium",
    status: "pending",
    implementationSteps: [
      "Navigate to the homepage in the editor.",
      "Click on an image to open the image settings.",
      "In the 'Alt Text' field, write a brief, descriptive sentence about the image.",
      "Repeat for all remaining images without alt text.",
    ],
  },
  {
    id: "conversion-1",
    title: "Make 'Get a Quote' Button More Prominent",
    description: "Increase quote requests by changing your primary call-to-action button color to a higher contrast.",
    category: "Conversion",
    difficulty: "Easy",
    impact: "High",
    status: "pending",
    implementationSteps: [
      "Select the 'Get a Quote' button in the hero section.",
      "In the style panel, change the background color to 'Electric Blue'.",
      "Observe the increased contrast and visibility.",
      "Publish your changes.",
    ],
  },
  {
    id: "content-1",
    title: "Expand Your 'About Us' Section",
    description: "Build trust with visitors by adding more detail about your company's story and team members.",
    category: "Content",
    difficulty: "Medium",
    impact: "Medium",
    status: "pending",
    implementationSteps: [
      "Go to the 'About Us' page.",
      "Add a new text block titled 'Our Story'.",
      "Write 2-3 paragraphs about your company's history.",
      "Add a 'Meet the Team' section with photos and short bios.",
    ],
  },
  {
    id: "design-1",
    title: "Improve Readability on Blog Posts",
    description: "Increase the font size and line height for body text on your blog to improve reader engagement.",
    category: "Design",
    difficulty: "Easy",
    impact: "Low",
    status: "applied",
    implementationSteps: [],
    metrics: {
      before: "2m 15s",
      after: "2m 45s",
      change: "+22%",
    },
  },
  {
    id: "seo-2",
    title: "Target 'Local Coffee Shop' Keyword",
    description:
      "Create a new blog post optimized for the keyword 'local coffee shop' to attract more nearby customers.",
    category: "SEO",
    difficulty: "Medium",
    impact: "High",
    status: "tracking",
    implementationSteps: [],
    metrics: {
      before: "Not Ranked",
      after: "Page 2, #14",
      change: "Tracking...",
    },
  },
]
