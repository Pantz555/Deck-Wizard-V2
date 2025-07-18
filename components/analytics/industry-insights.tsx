"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import type { IndustryAnalytics } from "@/lib/types/analytics"
import { Coffee, Utensils, Briefcase, ShoppingCart, TrendingUp, TrendingDown, MapPin, Star, Users } from "lucide-react"

interface IndustryInsightsProps {
  data: IndustryAnalytics
}

export function IndustryInsights({ data }: IndustryInsightsProps) {
  const getIndustryIcon = (type: string) => {
    switch (type) {
      case "coffee_shop":
        return <Coffee className="h-5 w-5" />
      case "restaurant":
        return <Utensils className="h-5 w-5" />
      case "freelancer":
        return <Briefcase className="h-5 w-5" />
      case "ecommerce":
        return <ShoppingCart className="h-5 w-5" />
      default:
        return <Coffee className="h-5 w-5" />
    }
  }

  const getTrendIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return null
    }
  }

  const renderCoffeeShopInsights = () => {
    if (data.type !== "coffee_shop") return null
    const metrics = data.specificMetrics as any

    return (
      <div className="space-y-6">
        {/* Location-Based Visitors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Location-Based Visitors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.locationBasedVisitors?.map((location: any) => (
                <div key={location.area} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{location.area}</p>
                    <p className="text-sm text-muted-foreground">{location.distance} away</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{location.visitors.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">visitors</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Popular Products */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.popularProducts}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="product" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="views" fill="#8b5cf6" name="Views" />
                  <Bar dataKey="interest" fill="#06b6d4" name="Interest Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Loyalty Indicators */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Customer Loyalty Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {metrics.loyaltyIndicators?.map((indicator: any) => (
                <div key={indicator.metric} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{indicator.metric}</h4>
                    {getTrendIcon(indicator.trend)}
                  </div>
                  <p className="text-2xl font-bold">{indicator.value}%</p>
                  <Progress value={indicator.value} className="h-2 mt-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Seasonal Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Seasonal Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {metrics.seasonalTrends?.map((season: any) => (
                <div key={season.season} className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">{season.season}</h4>
                  <p className="text-lg font-bold mb-2">{season.visitors.toLocaleString()} visitors</p>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Popular Items:</p>
                    <div className="flex flex-wrap gap-1">
                      {season.popularItems?.map((item: string) => (
                        <Badge key={item} variant="secondary" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Competitor Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Competitive Landscape</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.competitorAnalysis?.map((competitor: any) => (
                <div key={competitor.competitor} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{competitor.competitor}</h4>
                    <Badge variant="outline">{competitor.marketShare}% Market Share</Badge>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium text-green-800 mb-1">Their Strengths:</p>
                      <ul className="text-sm text-green-700 space-y-1">
                        {competitor.strengths?.map((strength: string) => (
                          <li key={strength}>• {strength}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-blue-800 mb-1">Your Opportunities:</p>
                      <ul className="text-sm text-blue-700 space-y-1">
                        {competitor.opportunities?.map((opportunity: string) => (
                          <li key={opportunity}>• {opportunity}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderRestaurantInsights = () => {
    if (data.type !== "restaurant") return null
    const metrics = data.specificMetrics as any

    return (
      <div className="space-y-6">
        {/* Menu Item Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Menu Item Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.menuItemViews?.map((item: any) => (
                <div key={item.item} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{item.item}</p>
                    <p className="text-sm text-muted-foreground">{item.views} views</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">{item.orders || 0} orders</p>
                    <Badge variant="secondary">{item.conversionRate}% CVR</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Peak Hours */}
        <Card>
          <CardHeader>
            <CardTitle>Peak Dining Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.peakHours}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" tickFormatter={(hour) => `${hour}:00`} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="visitors" fill="#8b5cf6" name="Visitors" />
                  <Bar dataKey="orders" fill="#10b981" name="Orders" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Review Sentiment */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Customer Review Sentiment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600 mb-2">
                  {metrics.reviewSentiment?.averageRating || 0}/5
                </div>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Positive</span>
                  <span className="text-sm font-medium">{metrics.reviewSentiment?.positive || 0}%</span>
                </div>
                <Progress value={metrics.reviewSentiment?.positive || 0} className="h-2" />

                <div className="flex items-center justify-between">
                  <span className="text-sm">Neutral</span>
                  <span className="text-sm font-medium">{metrics.reviewSentiment?.neutral || 0}%</span>
                </div>
                <Progress value={metrics.reviewSentiment?.neutral || 0} className="h-2" />

                <div className="flex items-center justify-between">
                  <span className="text-sm">Negative</span>
                  <span className="text-sm font-medium">{metrics.reviewSentiment?.negative || 0}%</span>
                </div>
                <Progress value={metrics.reviewSentiment?.negative || 0} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Local Search Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Local Search Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">Google My Business Views</p>
                <p className="text-2xl font-bold text-blue-600">
                  {metrics.localSearchPerformance?.googleMyBusinessViews?.toLocaleString() || 0}
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800">Direction Requests</p>
                <p className="text-2xl font-bold text-green-600">
                  {metrics.localSearchPerformance?.directionsRequests?.toLocaleString() || 0}
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-800">Phone Clicks</p>
                <p className="text-2xl font-bold text-purple-600">
                  {metrics.localSearchPerformance?.phoneCallClicks?.toLocaleString() || 0}
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <p className="text-sm text-yellow-800">Website Clicks</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {metrics.localSearchPerformance?.websiteClicks?.toLocaleString() || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderFreelancerInsights = () => {
    if (data.type !== "freelancer") return null
    const metrics = data.specificMetrics as any

    return (
      <div className="space-y-6">
        {/* Portfolio Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Portfolio Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.portfolioPerformance?.map((item: any) => (
                <div key={item.title} className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">{item.title}</h4>
                  <div className="grid gap-2 md:grid-cols-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Views</p>
                      <p className="text-lg font-bold">{item.views.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Inquiries</p>
                      <p className="text-lg font-bold">{item.inquiries}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Conversion Rate</p>
                      <p className="text-lg font-bold">{item.conversionRate}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Service Inquiries */}
        <Card>
          <CardHeader>
            <CardTitle>Service Inquiry Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.serviceInquiries}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="service" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="inquiries" fill="#8b5cf6" name="Inquiries" />
                  <Bar dataKey="quality" fill="#10b981" name="Quality Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Client Acquisition Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Client Acquisition Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.clientAcquisitionSources?.map((source: any) => (
                <div key={source.source} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{source.source}</p>
                    <p className="text-sm text-muted-foreground">{source.clients} clients</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">${source.value.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Total Value</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Industry Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {getIndustryIcon(data.type)}
            {data.type.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())} Analytics
          </CardTitle>
          <p className="text-sm text-muted-foreground">Industry-specific insights tailored for your business type</p>
        </CardHeader>
      </Card>

      {/* Render industry-specific content */}
      {renderCoffeeShopInsights()}
      {renderRestaurantInsights()}
      {renderFreelancerInsights()}

      {/* Industry Benchmarks */}
      <Card>
        <CardHeader>
          <CardTitle>Industry Benchmarks</CardTitle>
          <p className="text-sm text-muted-foreground">How your metrics compare to industry averages</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-800">Above Average Performance</h4>
              <p className="text-sm text-green-700 mt-1">
                Your conversion rate is 23% higher than the industry average for {data.type.replace("_", " ")}{" "}
                businesses.
              </p>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800">Industry Insight</h4>
              <p className="text-sm text-blue-700 mt-1">
                {data.type === "coffee_shop" &&
                  "Coffee shops typically see 40% of their traffic from local searches within 2 miles."}
                {data.type === "restaurant" &&
                  "Restaurants with online menus see 35% higher conversion rates than those without."}
                {data.type === "freelancer" && "Freelancers with detailed portfolios get 60% more qualified inquiries."}
              </p>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-medium text-yellow-800">Growth Opportunity</h4>
              <p className="text-sm text-yellow-700 mt-1">
                {data.type === "coffee_shop" &&
                  "Consider adding online ordering - coffee shops with this feature see 25% higher revenue per visitor."}
                {data.type === "restaurant" &&
                  "Adding reservation functionality could increase your conversion rate by up to 18%."}
                {data.type === "freelancer" &&
                  "Adding client testimonials could improve your inquiry quality score by 15%."}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
