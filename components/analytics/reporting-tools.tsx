"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Download, Mail, Calendar, FileText, Share2, Settings } from "lucide-react"

interface ReportingToolsProps {
  onExport: (format: "csv" | "pdf" | "json") => void
}

export function ReportingTools({ onExport }: ReportingToolsProps) {
  const [selectedFormat, setSelectedFormat] = useState<"csv" | "pdf" | "json">("pdf")
  const [reportFrequency, setReportFrequency] = useState("weekly")

  const reportTypes = [
    {
      name: "Executive Summary",
      description: "High-level overview for stakeholders",
      format: "PDF",
      pages: "2-3 pages",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      name: "Detailed Analytics",
      description: "Comprehensive data analysis",
      format: "PDF",
      pages: "8-12 pages",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      name: "Raw Data Export",
      description: "All metrics in spreadsheet format",
      format: "CSV",
      pages: "Data file",
      icon: <Download className="h-4 w-4" />,
    },
    {
      name: "API Data",
      description: "Machine-readable format",
      format: "JSON",
      pages: "Data file",
      icon: <Download className="h-4 w-4" />,
    },
  ]

  const scheduledReports = [
    {
      name: "Weekly Performance Report",
      recipients: "team@company.com",
      frequency: "Every Monday",
      format: "PDF",
      status: "Active",
    },
    {
      name: "Monthly Executive Summary",
      recipients: "executives@company.com",
      frequency: "1st of each month",
      format: "PDF",
      status: "Active",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Export Tools */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Analytics Data
          </CardTitle>
          <p className="text-sm text-muted-foreground">Download your analytics data in various formats</p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {reportTypes.map((report) => (
              <div key={report.name} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  {report.icon}
                  <h4 className="font-medium">{report.name}</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{report.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline">{report.format}</Badge>
                  <span className="text-xs text-muted-foreground">{report.pages}</span>
                </div>
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => onExport(report.format.toLowerCase() as "csv" | "pdf" | "json")}
                >
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Scheduled Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Scheduled Reports
          </CardTitle>
          <p className="text-sm text-muted-foreground">Automatically send reports to your team</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scheduledReports.map((report, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium">{report.name}</h4>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {report.recipients}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {report.frequency}
                    </span>
                    <Badge variant="outline">{report.format}</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">{report.status}</Badge>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}

            <Button variant="outline" className="w-full bg-transparent">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule New Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sharing Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5" />
            Share Analytics
          </CardTitle>
          <p className="text-sm text-muted-foreground">Share insights with your team or clients</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Public Dashboard Link</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Create a shareable link to a read-only version of your analytics
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Generate Link
                </Button>
                <Button variant="outline" size="sm">
                  Configure Access
                </Button>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">White-label Reports</h4>
              <p className="text-sm text-muted-foreground mb-3">Create branded reports for your clients</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Customize Branding
                </Button>
                <Badge className="bg-purple-100 text-purple-800">Pro Feature</Badge>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Email Insights</h4>
              <p className="text-sm text-muted-foreground mb-3">Send key metrics via email to stakeholders</p>
              <div className="flex items-center gap-2">
                <Select value={reportFrequency} onValueChange={setReportFrequency}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
                <Button size="sm">
                  <Mail className="h-4 w-4 mr-2" />
                  Setup Email
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Integration Options */}
      <Card>
        <CardHeader>
          <CardTitle>Data Integration</CardTitle>
          <p className="text-sm text-muted-foreground">Connect your analytics with other tools</p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Google Analytics</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Sync data with Google Analytics for comprehensive tracking
              </p>
              <Button variant="outline" size="sm">
                Connect
              </Button>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Slack Integration</h4>
              <p className="text-sm text-muted-foreground mb-3">Get daily analytics summaries in your Slack channels</p>
              <Button variant="outline" size="sm">
                Setup Slack
              </Button>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">API Access</h4>
              <p className="text-sm text-muted-foreground mb-3">Access your data programmatically via REST API</p>
              <Button variant="outline" size="sm">
                Get API Key
              </Button>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Webhook Notifications</h4>
              <p className="text-sm text-muted-foreground mb-3">Receive real-time notifications for important events</p>
              <Button variant="outline" size="sm">
                Configure
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
