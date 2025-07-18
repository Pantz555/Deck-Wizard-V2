import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb } from "lucide-react"

interface AiInsightsProps {
  data: {
    id: number
    title: string
    description: string
    category: string
    priority: string
  }[]
}

export function AiInsights({ data }: AiInsightsProps) {
  const priorityColors: { [key: string]: string } = {
    High: "bg-red-500 hover:bg-red-500",
    Medium: "bg-yellow-500 hover:bg-yellow-500",
    Low: "bg-green-500 hover:bg-green-500",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-400" />
          AI-Powered Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((insight) => (
            <div key={insight.id} className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-sm mb-1">{insight.title}</h4>
                <Badge variant="secondary" className={`${priorityColors[insight.priority]} text-white`}>
                  {insight.priority}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{insight.description}</p>
              <Badge variant="outline">{insight.category}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
