"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d">("7d")

  const stats = [
    { label: "Views", value: "1.2M", change: "+12%" },
    { label: "Avg View Time", value: "34s", change: "+8%" },
    { label: "Completion %", value: "72%", change: "+5%" },
    { label: "Engagement", value: "8.3%", change: "+2%" },
  ]

  const topClips = [
    {
      name: "Beach Sunset Moment",
      views: "245K",
      completion: "78%",
      engagement: "12.3%",
    },
    {
      name: "Funny Reaction Cut",
      views: "198K",
      completion: "82%",
      engagement: "15.1%",
    },
    {
      name: "Tutorial Step 3",
      views: "156K",
      completion: "65%",
      engagement: "7.8%",
    },
    {
      name: "Opening Hook v2",
      views: "134K",
      completion: "88%",
      engagement: "9.4%",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Analytics</h1>
            <p className="text-muted-foreground">Track performance and view insights</p>
          </div>
          <div className="flex gap-2">
            <Button variant={timeRange === "7d" ? "default" : "outline"} size="sm" onClick={() => setTimeRange("7d")}>
              7 Days
            </Button>
            <Button variant={timeRange === "30d" ? "default" : "outline"} size="sm" onClick={() => setTimeRange("30d")}>
              30 Days
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6">
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold">{stat.value}</p>
                <span className="text-sm text-primary">{stat.change}</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Performance Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Performance Over Time</h3>
          <div className="h-64 bg-muted/30 rounded flex items-center justify-center">
            <p className="text-muted-foreground">[Line Chart: Views, Engagement, Completion over time]</p>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-6">
          {/* Top Clips */}
          <Card className="p-6 col-span-2">
            <h3 className="text-lg font-semibold mb-4">Top Performing Clips</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Clip Name</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Views</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Completion</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {topClips.map((clip, i) => (
                    <tr key={i} className="border-b border-border last:border-0">
                      <td className="py-3 px-4 text-sm font-medium">{clip.name}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{clip.views}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{clip.completion}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{clip.engagement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Insights */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Key Insights</h3>
            <div className="space-y-4">
              <div className="p-4 bg-primary/10 rounded-lg">
                <p className="text-sm font-medium text-primary mb-1">📈 Hook Performance</p>
                <p className="text-xs text-muted-foreground">Clips with question hooks have +18% retention</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">⏱️ Optimal Length</p>
                <p className="text-xs text-muted-foreground">15-20 second clips perform best</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">🎯 Best Time</p>
                <p className="text-xs text-muted-foreground">Posts at 6-8 PM get 2x more views</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
