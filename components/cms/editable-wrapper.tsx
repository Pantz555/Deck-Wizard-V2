"use client"

import type React from "react"

import { cn } from "@/lib/utils"

export function EditableWrapper({
  children,
  elementId,
  isSelected,
  dispatch,
  className,
}: {
  children: React.ReactNode
  elementId: string
  isSelected: boolean
  dispatch: React.Dispatch<any>
  className?: string
}) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch({ type: "SELECT_ELEMENT", payload: elementId })
  }

  return (
    <div
      onClick={handleClick}
      className={cn(
        "relative cursor-pointer transition-all duration-200",
        isSelected
          ? "outline-dashed outline-2 outline-offset-4 outline-spark-purple"
          : "hover:outline-dashed hover:outline-2 hover:outline-gray-300",
        className,
      )}
    >
      {children}
    </div>
  )
}
