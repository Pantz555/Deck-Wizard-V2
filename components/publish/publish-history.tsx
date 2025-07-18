import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { deploymentHistory } from "@/data/publish"
import { GitCommit, RotateCcw } from "lucide-react"

export function PublishHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Publish History</CardTitle>
        <CardDescription>Review past deployments and roll back to a previous version if needed.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Commit</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {deploymentHistory.map((d) => (
              <TableRow key={d.id}>
                <TableCell className="font-medium flex items-center gap-2">
                  <GitCommit className="h-4 w-4 text-muted-foreground" />
                  <span>{d.commit}</span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={d.status === "Success" ? "default" : d.status === "Failed" ? "destructive" : "secondary"}
                    className={d.status === "Success" ? "bg-success-green" : ""}
                  >
                    {d.status}
                  </Badge>
                </TableCell>
                <TableCell>{new Date(d.timestamp).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" disabled={d.status === "Rolled Back"}>
                    <RotateCcw className="mr-2 h-3 w-3" />
                    Rollback
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
