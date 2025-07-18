"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Check, Copy, Loader2 } from "lucide-react"

type Status = "idle" | "checking" | "connected" | "error"

export function DomainManager() {
  const [domain, setDomain] = useState("")
  const [status, setStatus] = useState<Status>("idle")

  const handleConnect = () => {
    if (!domain) return
    setStatus("checking")
    setTimeout(() => {
      if (domain.includes(".")) {
        setStatus("connected")
      } else {
        setStatus("error")
      }
    }, 2000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Custom Domain</CardTitle>
        <CardDescription>Connect your own domain to give your site a professional address.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input
            placeholder="your-domain.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            disabled={status === "checking"}
          />
          <Button onClick={handleConnect} disabled={status === "checking" || !domain}>
            {status === "checking" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Connect
          </Button>
        </div>
      </CardContent>
      {status === "connected" && (
        <CardFooter>
          <Alert variant="default" className="border-success-green text-success-green">
            <Check className="h-4 w-4" />
            <AlertTitle>Domain Connected!</AlertTitle>
            <AlertDescription>
              {domain} is now pointing to your Spark site. Changes may take up to 24 hours to propagate.
            </AlertDescription>
          </Alert>
        </CardFooter>
      )}
      {status === "error" && (
        <CardFooter>
          <Alert variant="destructive">
            <AlertTitle>Configuration Error</AlertTitle>
            <AlertDescription>
              <p className="mb-2">
                We couldn't verify your domain. Please add the following DNS records to your domain provider:
              </p>
              <div className="p-2 bg-muted rounded-md font-mono text-sm space-y-1">
                <DnsRecord type="A" name="@" value="76.76.21.21" />
                <DnsRecord type="CNAME" name="www" value="cname.spark-sites.com" />
              </div>
            </AlertDescription>
          </Alert>
        </CardFooter>
      )}
    </Card>
  )
}

function DnsRecord({ type, name, value }: { type: string; name: string; value: string }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="flex items-center justify-between">
      <span>
        {type} {name} &#8594; {value}
      </span>
      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCopy}>
        {copied ? <Check className="h-3 w-3 text-success-green" /> : <Copy className="h-3 w-3" />}
      </Button>
    </div>
  )
}
