"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, BarChart3, Users, Globe, TrendingUp, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { NavigationHeader } from "@/components/layout/navigation-header"

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [showWelcome, setShowWelcome] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    const userData = localStorage.getItem("user")

    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    if (userData) {
      setUser(JSON.parse(userData))
    }

    const justLoggedIn = sessionStorage.getItem("justLoggedIn")
    if (justLoggedIn) {
      setShowWelcome(true)
      sessionStorage.removeItem("justLoggedIn")
      setTimeout(() => setShowWelcome(false), 5000)
    }

    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  const stats = [
    { title: "Total Websites", value: "3", icon: Globe, change: "+2 this month" },
    { title: "Total Visitors", value: "1,234", icon: Users, change: "+12% from last month" },
    { title: "Page Views", value: "5,678", icon: BarChart3, change: "+8% from last month" },
    { title: "Conversion Rate", value: "3.2%", icon: TrendingUp, change: "+0.5% from last month" },
  ]

  const projects = [
    {
      id: 1,
      name: "My Coffee Shop",
      url: "mycoffeeshop.spark.app",
      status: "Published",
      visitors: "234",
      image: "/images/template-business.png",
    },
    {
      id: 2,
      name: "Portfolio Site",
      url: "portfolio.spark.app",
      status: "Draft",
      visitors: "0",
      image: "/images/template-portfolio.png",
    },
    {
      id: 3,
      name: "Restaurant Menu",
      url: "restaurant.spark.app",
      status: "Published",
      visitors: "156",
      image: "/images/template-restaurant.png",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showWelcome && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              🎉 Welcome to Spark, {user?.name}! You're all set to start building amazing websites with AI.
            </AlertDescription>
          </Alert>
        )}

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name || "User"}!</h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your websites today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-green-600">{stat.change}</p>
                  </div>
                  {stat.icon && <stat.icon className="h-8 w-8 text-purple-600" />}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Websites</h2>
            <Link href="/create">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create New Website
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-100">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    width={400}
                    height={250}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <p className="text-sm text-gray-600">{project.url}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${project.status === "Published" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
                    >
                      {project.status}
                    </span>
                    <span className="text-sm text-gray-600">{project.visitors} visitors</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
