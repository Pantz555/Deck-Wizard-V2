"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { Button } from "./button"

interface BottomSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

const BottomSheetContext = React.createContext<{ onClose: () => void } | null>(null)

export const BottomSheet = ({ open, onOpenChange, children }: BottomSheetProps) => {
  const onClose = () => onOpenChange(false)

  return (
    <AnimatePresence>
      {open && (
        <BottomSheetContext.Provider value={{ onClose }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 bg-black/60 z-50"
            onClick={onClose}
          />
          {children}
        </BottomSheetContext.Provider>
      )}
    </AnimatePresence>
  )
}

export const BottomSheetContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, ...props }, ref) => {
    const context = React.useContext(BottomSheetContext)
    if (!context) {
      throw new Error("BottomSheetContent must be used within a BottomSheet")
    }

    return (
      <motion.div
        ref={ref}
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="fixed bottom-0 left-0 right-0 max-h-[90vh] w-full bg-card rounded-t-2xl z-50 overflow-y-auto"
        {...props}
      >
        <div className="absolute top-3 right-3">
          <Button variant="ghost" size="icon" onClick={context.onClose}>
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </Button>
        </div>
        {children}
      </motion.div>
    )
  },
)
BottomSheetContent.displayName = "BottomSheetContent"

export const BottomSheetHeader = (props: React.HTMLAttributes<HTMLDivElement>) => (
  <div className="p-4 border-b text-center" {...props} />
)
export const BottomSheetTitle = (props: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h2 className="text-lg font-semibold" {...props} />
)
