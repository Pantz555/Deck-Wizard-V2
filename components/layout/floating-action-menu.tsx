"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, Layout, HelpCircle, Settings, X, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

export function FloatingActionMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    { icon: Plus, label: "Create Website", href: "/create", color: "bg-green-500" },
    { icon: Layout, label: "Browse Templates", href: "/templates", color: "bg-blue-500" },
    { icon: HelpCircle, label: "Get Help", href: "/help", color: "bg-yellow-500" },
    { icon: Settings, label: "Settings", href: "/settings", color: "bg-gray-500" },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Items */}
      <div
        className={cn(
          "absolute bottom-16 right-0 space-y-3 transition-all duration-300 ease-in-out",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none",
        )}
      >
        {actions.map((action, index) => (
          <div key={index} className="flex items-center justify-end space-x-3">
            <span className="bg-white px-3 py-2 rounded-lg shadow-lg text-sm font-medium whitespace-nowrap">
              {action.label}
            </span>
            <Link
              href={action.href}
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform",
                action.color,
              )}
            >
              <action.icon className="w-6 h-6" />
            </Link>
          </div>
        ))}
      </div>

      {/* Main FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        aria-label="Toggle quick actions menu"
        aria-expanded={isOpen}
      >
        <div className="relative w-6 h-6">
          <X
            className={cn(
              "absolute transition-all duration-300",
              isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0",
            )}
          />
          <Sparkles
            className={cn(
              "absolute transition-all duration-300",
              isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100",
            )}
          />
        </div>
      </button>
    </div>
  )
}
