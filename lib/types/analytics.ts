export interface AnalyticsData {
  overview: OverviewMetrics
  traffic: TrafficAnalytics
  performance: PerformanceMetrics
  engagement: EngagementMetrics
  conversions: ConversionAnalytics
  industrySpecific: IndustryAnalytics
  realTime: RealTimeData
}

export interface OverviewMetrics {
  totalVisitors: number
  uniqueVisitors: number
  pageViews: number
  bounceRate: number
  avgSessionDuration: number
  conversionRate: number
  revenue?: number
  leads: number
  growthRate: number
  previousPeriodComparison: {
    visitors: number
    pageViews: number
    conversions: number
  }
}

export interface TrafficAnalytics {
  sources: TrafficSource[]
  geographic: GeographicData[]
  devices: DeviceData[]
  browsers: BrowserData[]
  timePatterns: TimePattern[]
  referrers: ReferrerData[]
}

export interface TrafficSource {
  source: string
  visitors: number
  percentage: number
  conversionRate: number
  revenue?: number
  trend: "up" | "down" | "stable"
}

export interface GeographicData {
  country: string
  countryCode: string
  visitors: number
  percentage: number
  avgSessionDuration: number
  bounceRate: number
}

export interface DeviceData {
  device: "desktop" | "mobile" | "tablet"
  visitors: number
  percentage: number
  conversionRate: number
  avgSessionDuration: number
}

export interface PerformanceMetrics {
  pageSpeed: number
  mobileScore: number
  seoScore: number
  accessibilityScore: number
  coreWebVitals: {
    lcp: number // Largest Contentful Paint
    fid: number // First Input Delay
    cls: number // Cumulative Layout Shift
  }
  searchRankings: SearchRanking[]
}

export interface SearchRanking {
  keyword: string
  position: number
  previousPosition: number
  searchVolume: number
  difficulty: number
}

export interface EngagementMetrics {
  avgTimeOnSite: number
  pagesPerSession: number
  popularPages: PopularPage[]
  exitPages: ExitPage[]
  scrollDepth: number
  socialShares: SocialShare[]
  heatmapData: HeatmapData[]
}

export interface PopularPage {
  path: string
  title: string
  views: number
  uniqueViews: number
  avgTimeOnPage: number
  bounceRate: number
  exitRate: number
}

export interface ConversionAnalytics {
  goals: Goal[]
  funnels: ConversionFunnel[]
  attributionData: AttributionData[]
  customerJourney: JourneyStep[]
}

export interface Goal {
  id: string
  name: string
  type: "page_view" | "form_submission" | "purchase" | "custom"
  target: number
  achieved: number
  conversionRate: number
  value?: number
}

export interface ConversionFunnel {
  name: string
  steps: FunnelStep[]
  overallConversionRate: number
}

export interface FunnelStep {
  name: string
  visitors: number
  conversionRate: number
  dropOffRate: number
}

export interface IndustryAnalytics {
  type: "restaurant" | "coffee_shop" | "freelancer" | "ecommerce" | "blog" | "portfolio"
  specificMetrics: RestaurantMetrics | CoffeeShopMetrics | FreelancerMetrics | EcommerceMetrics
}

export interface RestaurantMetrics {
  menuItemViews: MenuItemView[]
  reservationRequests: number
  peakHours: TimeSlot[]
  reviewSentiment: SentimentData
  localSearchPerformance: LocalSearchData
}

export interface CoffeeShopMetrics {
  locationBasedVisitors: LocationData[]
  popularProducts: ProductView[]
  loyaltyIndicators: LoyaltyMetric[]
  seasonalTrends: SeasonalData[]
  competitorAnalysis: CompetitorData[]
}

export interface FreelancerMetrics {
  portfolioPerformance: PortfolioItem[]
  contactFormConversions: number
  serviceInquiries: ServiceInquiry[]
  clientAcquisitionSources: AcquisitionSource[]
  projectInquiryQuality: QualityScore[]
}

export interface EcommerceMetrics {
  productViews: ProductView[]
  cartAbandonmentRate: number
  averageOrderValue: number
  bestSellingProducts: string[]
  customerRetentionRate: number
}

export interface RealTimeData {
  activeVisitors: number
  currentPageViews: PageView[]
  liveConversions: Conversion[]
  recentActivity: Activity[]
  alertsAndNotifications: Alert[]
}

export interface BusinessIntelligence {
  revenueTracking: RevenueData
  leadGeneration: LeadData
  customerLifetimeValue: number
  roiMetrics: ROIData
  predictiveInsights: Insight[]
}

export interface ActionableRecommendation {
  id: string
  title: string
  description: string
  category: "seo" | "performance" | "conversion" | "content" | "technical"
  priority: "high" | "medium" | "low"
  impact: "high" | "medium" | "low"
  effort: "high" | "medium" | "low"
  estimatedImprovement: string
  actionSteps: string[]
}

// Additional supporting interfaces
export interface MenuItemView {
  item: string
  views: number
  orders?: number
  conversionRate: number
}

export interface TimeSlot {
  hour: number
  visitors: number
  orders?: number
}

export interface SentimentData {
  positive: number
  neutral: number
  negative: number
  averageRating: number
}

export interface LocalSearchData {
  googleMyBusinessViews: number
  directionsRequests: number
  phoneCallClicks: number
  websiteClicks: number
}

export interface LocationData {
  area: string
  visitors: number
  distance: string
}

export interface ProductView {
  product: string
  views: number
  interest: number
}

export interface LoyaltyMetric {
  metric: string
  value: number
  trend: "up" | "down" | "stable"
}

export interface SeasonalData {
  season: string
  visitors: number
  revenue?: number
  popularItems: string[]
}

export interface CompetitorData {
  competitor: string
  marketShare: number
  strengths: string[]
  opportunities: string[]
}

export interface PortfolioItem {
  title: string
  views: number
  inquiries: number
  conversionRate: number
}

export interface ServiceInquiry {
  service: string
  inquiries: number
  quality: number
}

export interface AcquisitionSource {
  source: string
  clients: number
  value: number
}

export interface QualityScore {
  criteria: string
  score: number
  maxScore: number
}

export interface PageView {
  path: string
  visitors: number
  timestamp: Date
}

export interface Conversion {
  type: string
  value?: number
  timestamp: Date
}

export interface Activity {
  type: string
  description: string
  timestamp: Date
}

export interface Alert {
  id: string
  type: "warning" | "info" | "success" | "error"
  title: string
  message: string
  timestamp: Date
  read: boolean
}

export interface RevenueData {
  total: number
  recurring: number
  oneTime: number
  growth: number
  forecast: number[]
}

export interface LeadData {
  total: number
  qualified: number
  converted: number
  sources: LeadSource[]
}

export interface LeadSource {
  source: string
  leads: number
  quality: number
}

export interface ROIData {
  totalROI: number
  marketingROI: number
  contentROI: number
  seoROI: number
}

export interface Insight {
  title: string
  description: string
  confidence: number
  impact: "high" | "medium" | "low"
}

export interface TimePattern {
  hour: number
  day: string
  visitors: number
}

export interface ReferrerData {
  domain: string
  visitors: number
  conversionRate: number
}

export interface BrowserData {
  browser: string
  visitors: number
  percentage: number
}

export interface SocialShare {
  platform: string
  shares: number
  engagement: number
}

export interface HeatmapData {
  page: string
  clicks: ClickData[]
  scrollDepth: number
}

export interface ClickData {
  x: number
  y: number
  clicks: number
}

export interface ExitPage {
  path: string
  exits: number
  exitRate: number
}

export interface AttributionData {
  channel: string
  firstTouch: number
  lastTouch: number
  assisted: number
}

export interface JourneyStep {
  step: string
  visitors: number
  timeSpent: number
  nextStep?: string
}
