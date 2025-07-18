// Mock data for the analytics dashboard

export const timeSeriesData = {
  "7d": [
    { date: "Day 1", visitors: 150, pageViews: 350 },
    { date: "Day 2", visitors: 180, pageViews: 400 },
    { date: "Day 3", visitors: 220, pageViews: 510 },
    { date: "Day 4", visitors: 200, pageViews: 480 },
    { date: "Day 5", visitors: 250, pageViews: 550 },
    { date: "Day 6", visitors: 280, pageViews: 620 },
    { date: "Day 7", visitors: 300, pageViews: 680 },
  ],
  "30d": [
    { date: "Week 1", visitors: 1200, pageViews: 2800 },
    { date: "Week 2", visitors: 1450, pageViews: 3200 },
    { date: "Week 3", visitors: 1300, pageViews: 3000 },
    { date: "Week 4", visitors: 1600, pageViews: 3500 },
  ],
  "12m": [
    { date: "Jan", visitors: 5000, pageViews: 12000 },
    { date: "Feb", visitors: 5500, pageViews: 13000 },
    { date: "Mar", visitors: 6200, pageViews: 15000 },
    { date: "Apr", visitors: 6800, pageViews: 16000 },
    { date: "May", visitors: 7100, pageViews: 17000 },
    { date: "Jun", visitors: 7500, pageViews: 18000 },
  ],
}

export const statsData = {
  "7d": { visitors: 1580, bounceRate: 45.2, avgSession: "2m 15s", conversionRate: 3.1 },
  "30d": { visitors: 5550, bounceRate: 42.8, avgSession: "2m 30s", conversionRate: 3.5 },
  "12m": { visitors: 75000, bounceRate: 40.1, avgSession: "2m 45s", conversionRate: 4.2 },
}

export const popularPages = [
  { path: "/", views: 12050 },
  { path: "/services", views: 8760 },
  { path: "/about", views: 6540 },
  { path: "/blog/new-feature", views: 4321 },
  { path: "/contact", views: 2109 },
]

export const trafficSources = [
  { name: "Direct", value: 40, fill: "#6366F1" },
  { name: "Organic Search", value: 30, fill: "#8B5CF6" },
  { name: "Referral", value: 15, fill: "#A78BFA" },
  { name: "Social", value: 10, fill: "#C4B5FD" },
  { name: "Other", value: 5, fill: "#E0E7FF" },
]

export const geoData = [
  { country: "United States", visitors: 45, flag: "🇺🇸" },
  { country: "United Kingdom", visitors: 15, flag: "🇬🇧" },
  { country: "Canada", visitors: 10, flag: "🇨🇦" },
  { country: "Germany", visitors: 8, flag: "🇩🇪" },
  { country: "Australia", visitors: 7, flag: "🇦🇺" },
]

export const conversionFunnelData = [
  { stage: "Visited Site", value: 10000, rate: 100 },
  { stage: "Viewed Service", value: 6500, rate: 65 },
  { stage: "Added to Cart", value: 2500, rate: 25 },
  { stage: "Purchased", value: 1250, rate: 12.5 },
]

export const aiInsights = [
  {
    id: 1,
    title: "Optimize Your 'About' Page",
    description:
      "Your 'About' page has a high bounce rate (72%). Consider adding a video or team photos to increase engagement.",
    category: "Content",
    priority: "High",
  },
  {
    id: 2,
    title: "Keyword Opportunity: 'Artisanal Coffee Beans'",
    description: "You are ranking on page 2 for this keyword. Creating a dedicated blog post could push you to page 1.",
    category: "SEO",
    priority: "High",
  },
  {
    id: 3,
    title: "Improve Mobile Load Speed",
    description: "Your mobile load time is 3.2s. Compressing images on your homepage could improve this by up to 1.5s.",
    category: "Performance",
    priority: "Medium",
  },
]
