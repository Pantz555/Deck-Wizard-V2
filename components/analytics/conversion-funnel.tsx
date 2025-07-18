import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ConversionFunnelProps {
  data: { stage: string; value: number; rate: number }[]
}

export function ConversionFunnel({ data }: ConversionFunnelProps) {
  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversion Funnel</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={item.stage}>
              <div className="flex justify-between items-center mb-1">
                <p className="text-sm font-medium">{item.stage}</p>
                <p className="text-sm text-muted-foreground">
                  {item.value.toLocaleString()} ({item.rate}%)
                </p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 dark:bg-gray-700">
                <div
                  className="bg-indigo-600 h-4 rounded-full"
                  style={{ width: `${(item.value / maxValue) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
