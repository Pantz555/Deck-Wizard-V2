"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, Plus, Globe, BarChart3, Settings, Edit, Trash2, Sparkles } from "lucide-react"
import Link from "next/link"

interface Project {
  id: string
  name: string
  url: string
  status: "published" | "draft"
  lastModified: string
  views: number
  conversions: number
  businessProfile?: any
  websiteData?: any
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [showWelcome, setShowWelcome] = useState(false)
  const [showNewWebsite, setShowNewWebsite] = useState(false)
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for new login
    const newLogin = sessionStorage.getItem("newLogin")
    if (newLogin) {
      setShowWelcome(true)
      sessionStorage.removeItem("newLogin")
      setTimeout(() => setShowWelcome(false), 4000)
    }

    // Check for new website creation
    const newWebsiteCreated = sessionStorage.getItem("newWebsiteCreated")
    if (newWebsiteCreated) {
      setShowNewWebsite(true)
      sessionStorage.removeItem("newWebsiteCreated")
      setTimeout(() => setShowNewWebsite(false), 5000)
    }

    const userData = localStorage.getItem("user")
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (e) {
        console.error("Failed to parse user data", e)
      }
    }

    // Load user websites from localStorage
    const userWebsites = JSON.parse(localStorage.getItem("userWebsites") || "[]")

    // Default mock projects if no user websites
    const mockProjects: Project[] = [
      {
        id: "1",
        name: "My Business Website",
        url: "mybusiness.com",
        status: "published",
        lastModified: "2 hours ago",
        views: 1247,
        conversions: 23,
      },
      {
        id: "2",
        name: "Portfolio Site",
        url: "portfolio.dev",
        status: "draft",
        lastModified: "1 day ago",
        views: 0,
        conversions: 0,
      },
    ]

    // Combine user websites with mock projects
    const allProjects = [...userWebsites, ...mockProjects]

    setTimeout(() => {
      setProjects(allProjects)
      setIsLoading(false)
    }, 1000)
  }, [])

  const handleDeleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId))

    // Update localStorage
    const userWebsites = JSON.parse(localStorage.getItem("userWebsites") || "[]")
    const updatedWebsites = userWebsites.filter((w: any) => w.id !== projectId)
    localStorage.setItem("userWebsites", JSON.stringify(updatedWebsites))
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
        <div className="animate-spin rounded-full h-24 w-24 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {showWelcome && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Welcome back! You've successfully logged in to your dashboard.
          </AlertDescription>
        </Alert>
      )}

      {showNewWebsite && (
        <Alert className="border-purple-200 bg-purple-50">
          <Sparkles className="h-4 w-4 text-purple-600" />
          <AlertDescription className="text-purple-800">
            🎉 Congratulations! Your new website has been created successfully and is ready to edit!
          </AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back{user?.user_metadata?.business_name ? `, ${user.user_metadata.business_name}` : ""}!
          </h1>
          <p className="text-gray-600 mt-1">Manage your websites and track their performance</p>
        </div>
        <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
          <Link href="/create">
            <Plus className="mr-2 h-5 w-5" />
            Create New Site
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sites</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">
              {projects.filter((p) => p.status === "published").length} published
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.reduce((sum, p) => sum + p.views, 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversions</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.reduce((sum, p) => sum + p.conversions, 0)}</div>
            <p className="text-xs text-muted-foreground">+12.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2%</div>
            <p className="text-xs text-muted-foreground">+0.5% from last month</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Websites</CardTitle>
          <CardDescription>Manage and edit your websites</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors gap-4"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                    <Globe className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg">{project.name}</h3>
                    <p className="text-sm text-gray-500">{project.url}</p>
                    {project.lastModified === "Just now" && (
                      <span className="inline-flex items-center gap-1 text-xs text-purple-600 font-medium">
                        <Sparkles className="w-3 h-3" />
                        Just created!
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-3 self-end sm:self-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${project.status === "published" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
                  >
                    {project.status}
                  </span>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/editor/${project.id}`}>
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    onClick={() => handleDeleteProject(project.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
