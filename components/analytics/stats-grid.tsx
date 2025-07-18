import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BarChart, MousePointerClick, Percent } from "lucide-react"

interface StatsGridProps {
  data: {
    visitors: number
    bounceRate: number
    avgSession: string
    conversionRate: number
  }
}

const stats = [
  { title: "Total Visitors", icon: Users, key: "visitors" },
  { title: "Bounce Rate", icon: BarChart, key: "bounceRate", suffix: "%" },
  { title: "Avg. Session", icon: MousePointerClick, key: "avgSession" },
  { title: "Conversion Rate", icon: Percent, key: "conversionRate", suffix: "%" },
]

export function StatsGrid({ data }: StatsGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data[stat.key as keyof typeof data]}
              {stat.suffix}
            </div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
