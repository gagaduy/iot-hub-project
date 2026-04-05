"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, Zap, Settings, Clock } from "lucide-react"

export function ActivityView() {
  const { activityLogs } = useApp()
  const [filter, setFilter] = useState<string>("all")

  const filteredLogs = filter === "all" 
    ? activityLogs 
    : activityLogs.filter(log => log.category === filter)

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "security": return <Shield className="w-4 h-4" />
      case "automation": return <Zap className="w-4 h-4" />
      case "system": return <Settings className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "security": return "bg-destructive/10 text-destructive"
      case "automation": return "bg-primary/10 text-primary"
      case "system": return "bg-muted text-muted-foreground"
      default: return "bg-muted text-muted-foreground"
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    return {
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      time: date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Activity History</h1>
          <p className="text-muted-foreground">View all system events and logs</p>
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Activities</SelectItem>
            <SelectItem value="security">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Security
              </div>
            </SelectItem>
            <SelectItem value="automation">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Automation
              </div>
            </SelectItem>
            <SelectItem value="system">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                System
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Activity Timeline */}
      <div className="space-y-4">
        {filteredLogs.map((log, index) => {
          const { date, time } = formatTimestamp(log.timestamp)
          return (
            <Card key={log.id} className="border-0 shadow-sm bg-card">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Timeline Indicator */}
                  <div className="flex flex-col items-center">
                    <div className={`p-2 rounded-full ${getCategoryColor(log.category)}`}>
                      {getCategoryIcon(log.category)}
                    </div>
                    {index < filteredLogs.length - 1 && (
                      <div className="w-0.5 h-8 bg-border mt-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                      <p className="font-medium text-foreground">{log.action}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{date}</span>
                        <span className="text-muted-foreground/50">|</span>
                        <span>{time}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs capitalize">
                        {log.category}
                      </Badge>
                      {log.device && (
                        <Badge variant="outline" className="text-xs">
                          {log.device}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredLogs.length === 0 && (
        <Card className="border-0 shadow-sm bg-card">
          <CardContent className="p-8 text-center">
            <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No activity logs found</p>
            <p className="text-sm text-muted-foreground">Try changing the filter</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
