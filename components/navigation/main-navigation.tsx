import { BarChart3, Globe, Layout, LayoutDashboard, Settings, TrendingUp, Wand2 } from "lucide-react"

import type { MainNavItem } from "@/types"

interface MainNavProps {
  items?: MainNavItem[]
}

export const navigationItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Create",
    href: "/create",
    icon: Wand2,
  },
  {
    name: "Templates",
    href: "/templates",
    icon: Layout,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    name: "Optimize",
    href: "/optimize",
    icon: TrendingUp,
  },
  {
    name: "Publish",
    href: "/publish",
    icon: Globe,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

export function MainNav({ items }: MainNavProps) {
  if (!items) {
    return null
  }

  return (
    <div className="hidden gap-6 lg:flex">
      {items?.length
        ? items.map((item, index) => (
            <a
              className="flex items-center text-sm font-medium transition-colors hover:text-foreground/80 sm:text-base"
              key={index}
              href={item.href}
            >
              {item.name}
            </a>
          ))
        : navigationItems.map((item, index) => (
            <a
              className="flex items-center text-sm font-medium transition-colors hover:text-foreground/80 sm:text-base"
              key={index}
              href={item.href}
            >
              {item.name}
            </a>
          ))}
    </div>
  )
}
