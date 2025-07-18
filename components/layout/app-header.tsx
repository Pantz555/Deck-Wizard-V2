"use client"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, Eye, Monitor, Tablet, Smartphone, ZoomIn, ZoomOut, LogOut } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

export function AppHeader({
  isLeftSidebarOpen,
  setIsLeftSidebarOpen,
}: { isLeftSidebarOpen: boolean; setIsLeftSidebarOpen: (isOpen: boolean) => void }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated") === "true"
    const userData = localStorage.getItem("user")

    setIsAuthenticated(authStatus)
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error("Error parsing user data:", error)
      }
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("user")
    window.location.href = "/marketing"
  }

  return (
    <header className="flex h-16 items-center justify-between border-b bg-warm-white px-4 md:px-6 shrink-0">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setIsLeftSidebarOpen(!isLeftSidebarOpen)}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-semibold">Editor</h1>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-1 rounded-lg bg-soft-gray p-1">
          <Button variant="ghost" size="icon" className="bg-warm-white">
            <Monitor className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Tablet className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Smartphone className="h-5 w-5" />
          </Button>
        </div>
        <div className="hidden md:flex items-center gap-1">
          <Button variant="ghost" size="icon">
            <ZoomOut className="h-5 w-5" />
          </Button>
          <span className="text-sm font-medium">100%</span>
          <Button variant="ghost" size="icon">
            <ZoomIn className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm">
          <Eye className="mr-2 h-4 w-4" />
          Preview
        </Button>
        <Button size="sm">Publish</Button>

        {isAuthenticated && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="ml-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://github.com/shadcn.png" alt="User" />
                  <AvatarFallback>
                    {user?.user_metadata?.business_name?.charAt(0) || user?.email?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium">{user?.user_metadata?.business_name || "User"}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard">Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings">Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  )
}
