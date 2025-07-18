import type React from "react"
import Link from "next/link"
import { Zap } from "lucide-react"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-soft-gray p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="h-8 w-8 text-spark-purple" />
            <span className="text-2xl font-bold text-charcoal">Spark</span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  )
}
