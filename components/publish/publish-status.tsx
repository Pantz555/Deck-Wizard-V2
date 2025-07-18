import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Globe, ShieldCheck } from "lucide-react"

export function PublishStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Status</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-soft-gray rounded-lg">
          <Globe className="mx-auto h-8 w-8 text-spark-purple" />
          <p className="mt-2 font-semibold">Domain</p>
          <p className="text-sm text-muted-foreground">my-awesome-project.com</p>
          <Badge className="mt-2 bg-success-green/20 text-success-green hover:bg-success-green/30">Connected</Badge>
        </div>
        <div className="p-4 bg-soft-gray rounded-lg">
          <ShieldCheck className="mx-auto h-8 w-8 text-spark-purple" />
          <p className="mt-2 font-semibold">SSL Certificate</p>
          <p className="text-sm text-muted-foreground">Valid until Oct 2024</p>
          <Badge className="mt-2 bg-success-green/20 text-success-green hover:bg-success-green/30">Active</Badge>
        </div>
        <div className="p-4 bg-soft-gray rounded-lg">
          <CheckCircle2 className="mx-auto h-8 w-8 text-spark-purple" />
          <p className="mt-2 font-semibold">Last Published</p>
          <p className="text-sm text-muted-foreground">Oct 27, 2023, 10:00 AM</p>
          <Badge className="mt-2 bg-success-green/20 text-success-green hover:bg-success-green/30">Success</Badge>
        </div>
      </CardContent>
    </Card>
  )
}
