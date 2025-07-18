"use client"
import Link from "next/link"
import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import {
  Zap,
  LayoutDashboard,
  PenSquare,
  Sparkles,
  BarChart2,
  Settings,
  Globe,
  Bot,
  ChevronDown,
  PlusCircle,
  ChevronsLeft,
  ChevronsRight,
  Wand2,
  LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Editor", href: "/editor/project-123", icon: PenSquare },
  { name: "Templates", href: "/templates", icon: Sparkles },
  { name: "Optimize", href: "/optimize", icon: Wand2 },
  { name: "Analytics", href: "/analytics", icon: BarChart2 },
  { name: "Publish", href: "/publish", icon: Globe },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function LeftSidebar({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (isOpen: boolean) => void }) {
  const pathname = usePathname()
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

  // Don't render sidebar if not authenticated
  if (!isAuthenticated) {
    return null
  }

  return (
    <aside className="flex h-full flex-col bg-warm-white border-r border-gray-200 p-4 transition-all duration-300 ease-in-out">
      <div className="flex items-center justify-between">
        <Link href="/dashboard" className={cn("flex items-center gap-2", !isOpen && "justify-center")}>
          <Zap className="h-7 w-7 text-spark-purple" />
          {isOpen && <span className="text-xl font-bold">Spark</span>}
        </Link>
        <Button variant="ghost" size="icon" className="hidden lg:flex" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <ChevronsLeft className="h-5 w-5" /> : <ChevronsRight className="h-5 w-5" />}
        </Button>
      </div>

      <div className="mt-6">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className={cn("w-full justify-between", !isOpen && "justify-center px-2")}>
              {isOpen && <span className="truncate">My Awesome Project</span>}
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64">
            <DropdownMenuItem>Project Alpha</DropdownMenuItem>
            <DropdownMenuItem>E-commerce Site</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create New Project
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <nav className="mt-6 flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-charcoal transition-all hover:bg-soft-gray",
              pathname.startsWith(item.href) && "bg-spark-purple/10 text-spark-purple font-semibold",
              !isOpen && "justify-center",
            )}
          >
            <item.icon className="h-5 w-5" />
            {isOpen && <span>{item.name}</span>}
          </Link>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        <div className={cn("p-3 bg-magic-shimmer/50 rounded-lg", !isOpen && "p-0 bg-transparent")}>
          {isOpen && <p className="text-sm font-semibold mb-2">AI Assistant</p>}
          <Button className="w-full" variant={isOpen ? "default" : "ghost"} size={isOpen ? "default" : "icon"}>
            <Bot className="h-5 w-5" />
            {isOpen && <span className="ml-2">Ask AI</span>}
          </Button>
        </div>

        <div className="flex items-center gap-3 border-t pt-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-3 w-full justify-start p-0 h-auto">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" alt="User" />
                  <AvatarFallback>
                    {user?.user_metadata?.business_name?.charAt(0) || user?.email?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                {isOpen && (
                  <div className="text-left">
                    <p className="text-sm font-semibold">{user?.user_metadata?.business_name || "User"}</p>
                    <p className="text-xs text-muted-foreground">Pro Plan</p>
                  </div>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link href="/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </aside>
  )
}
