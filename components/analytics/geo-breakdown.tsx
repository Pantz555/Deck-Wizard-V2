import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface GeoBreakdownProps {
  data: { country: string; visitors: number; flag: string }[]
}

export function GeoBreakdown({ data }: GeoBreakdownProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Countries</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {data.map((geo) => (
            <li key={geo.country} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{geo.flag}</span>
                <span className="font-medium">{geo.country}</span>
              </div>
              <span className="font-semibold">{geo.visitors}%</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
