"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CreateProjectModal } from "./create-project-modal"
import { PlusCircle, Calendar, Globe, BarChart3 } from "lucide-react"
import Link from "next/link"

interface Project {
  id: string
  name: string
  subdomain?: string
  custom_domain?: string
  created_at: string
}

interface DashboardClientProps {
  projects: Project[]
}

export function DashboardClient({ projects }: DashboardClientProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-charcoal">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here are your projects.</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <Card className="text-center py-12">
          <CardHeader>
            <CardTitle>No projects yet</CardTitle>
            <CardDescription>Create your first website to get started with Spark.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setIsCreateModalOpen(true)} size="lg">
              <PlusCircle className="mr-2 h-5 w-5" />
              Create Your First Project
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="truncate">{project.name}</span>
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/editor/${project.id}`}>
                      <BarChart3 className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Created {new Date(project.created_at).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {project.custom_domain && (
                    <div className="flex items-center gap-2 text-sm">
                      <Globe className="h-4 w-4 text-success-green" />
                      <span className="text-success-green">{project.custom_domain}</span>
                    </div>
                  )}
                  {project.subdomain && !project.custom_domain && (
                    <div className="flex items-center gap-2 text-sm">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{project.subdomain}.spark-sites.com</span>
                    </div>
                  )}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button asChild className="flex-1">
                    <Link href={`/editor/${project.id}`}>Edit</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href={`/analytics?project=${project.id}`}>Analytics</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <CreateProjectModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  )
}
