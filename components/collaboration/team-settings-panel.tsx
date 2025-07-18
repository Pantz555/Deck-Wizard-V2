"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Settings, Shield, Users, Globe, Bell, Save, AlertTriangle } from "lucide-react"
import type { TeamSettings } from "@/lib/types/collaboration"

interface TeamSettingsPanelProps {
  settings: TeamSettings
  onSettingsUpdate: (updates: Partial<TeamSettings>) => void
}

export function TeamSettingsPanel({ settings, onSettingsUpdate }: TeamSettingsPanelProps) {
  const [localSettings, setLocalSettings] = useState(settings)
  const [hasChanges, setHasChanges] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleSettingChange = (key: keyof TeamSettings, value: any) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // API call to save settings
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API call
      onSettingsUpdate(localSettings)
      setHasChanges(false)
    } catch (error) {
      console.error("Failed to save settings:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleReset = () => {
    setLocalSettings(settings)
    setHasChanges(false)
  }

  return (
    <div className="space-y-6">
      {/* Collaboration Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Collaboration Settings</span>
          </CardTitle>
          <CardDescription>Configure how team members collaborate on websites</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Allow Guest Access</Label>
              <p className="text-sm text-muted-foreground">
                Allow non-team members to view websites with a shared link
              </p>
            </div>
            <Switch
              checked={localSettings.allowGuestAccess}
              onCheckedChange={(checked) => handleSettingChange("allowGuestAccess", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable Comments</Label>
              <p className="text-sm text-muted-foreground">Allow team members to leave comments on website elements</p>
            </div>
            <Switch
              checked={localSettings.enableComments}
              onCheckedChange={(checked) => handleSettingChange("enableComments", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Version History</Label>
              <p className="text-sm text-muted-foreground">Keep track of all changes made to websites</p>
            </div>
            <Switch
              checked={localSettings.enableVersionHistory}
              onCheckedChange={(checked) => handleSettingChange("enableVersionHistory", checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Publishing Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>Publishing & Approval</span>
          </CardTitle>
          <CardDescription>Control who can publish websites and approval workflows</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Require Approval for Publishing</Label>
              <p className="text-sm text-muted-foreground">
                All website publications must be approved by an admin or owner
              </p>
            </div>
            <Switch
              checked={localSettings.requireApprovalForPublishing}
              onCheckedChange={(checked) => handleSettingChange("requireApprovalForPublishing", checked)}
            />
          </div>

          {localSettings.requireApprovalForPublishing && (
            <div className="ml-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2 text-blue-800">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm font-medium">Approval Required</span>
              </div>
              <p className="text-sm text-blue-700 mt-1">
                Team members with Editor role will need approval from Admins or Owners before publishing changes.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Client Portal Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="h-5 w-5" />
            <span>Client Portal</span>
          </CardTitle>
          <CardDescription>Configure client access and presentation settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable Client Portal</Label>
              <p className="text-sm text-muted-foreground">Allow clients to review and provide feedback on websites</p>
            </div>
            <Switch
              checked={localSettings.clientPortalEnabled}
              onCheckedChange={(checked) => handleSettingChange("clientPortalEnabled", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Custom Branding</Label>
              <p className="text-sm text-muted-foreground">Show your agency branding in client portals</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={localSettings.brandingEnabled ? "default" : "secondary"}>
                {localSettings.brandingEnabled ? "Pro Feature" : "Upgrade Required"}
              </Badge>
              <Switch
                checked={localSettings.brandingEnabled}
                onCheckedChange={(checked) => handleSettingChange("brandingEnabled", checked)}
                disabled={!localSettings.brandingEnabled} // Would check subscription tier
              />
            </div>
          </div>

          {localSettings.clientPortalEnabled && (
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="customDomain">Custom Portal Domain (Optional)</Label>
                <Input
                  id="customDomain"
                  placeholder="portal.youragency.com"
                  value={localSettings.customDomain || ""}
                  onChange={(e) => handleSettingChange("customDomain", e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Use your own domain for client portals (requires DNS configuration)
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Notifications</span>
          </CardTitle>
          <CardDescription>Configure team notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Email Notifications</Label>
              <div className="space-y-2 text-sm">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span>New team member joins</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span>Website published</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span>Comments added</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span>Daily activity summary</span>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <Label>In-App Notifications</Label>
              <div className="space-y-2 text-sm">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span>Real-time collaboration</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span>Approval requests</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span>System maintenance</span>
                </label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Changes */}
      {hasChanges && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-orange-800">
                <Settings className="h-4 w-4" />
                <span className="font-medium">You have unsaved changes</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={handleReset}>
                  Reset
                </Button>
                <Button size="sm" onClick={handleSave} disabled={isSaving}>
                  {isSaving ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
