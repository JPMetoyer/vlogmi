import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"

export default function Dashboard() {
  const kpis = [
    { label: "Total Views", value: "1.2M" },
    { label: "Avg View Time", value: "34s" },
    { label: "Completion %", value: "72%" },
    { label: "Engagement %", value: "8.3%" },
    { label: "Clips Ready", value: "23" },
  ]

  const recentActivity = [
    { action: 'Video "Summer Vlog 2024" processed', time: "2 min ago" },
    { action: '5 clips generated from "Beach Day"', time: "15 min ago" },
    { action: "Clip published to TikTok", time: "1 hour ago" },
    { action: "New video uploaded", time: "2 hours ago" },
    { action: "Analytics threshold reached", time: "3 hours ago" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Overview of recent activity and metrics</p>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-5 gap-4">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="p-6">
              <p className="text-sm text-muted-foreground mb-2">{kpi.label}</p>
              <p className="text-3xl font-bold">{kpi.value}</p>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex justify-between items-start pb-3 border-b border-border last:border-0">
                  <p className="text-sm text-foreground">{item.action}</p>
                  <p className="text-xs text-muted-foreground whitespace-nowrap ml-4">{item.time}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Chart Placeholder */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
            <div className="h-48 bg-muted/30 rounded flex items-center justify-center">
              <p className="text-muted-foreground text-sm">[Chart: Views over time]</p>
            </div>
          </Card>
        </div>

        {/* Start New Project */}
        <Card className="p-8 text-center">
          <h3 className="text-xl font-semibold mb-2">Start New Project</h3>
          <p className="text-muted-foreground mb-4">Upload your content and let AI create viral clips</p>
          <div className="h-32 bg-muted/30 rounded flex items-center justify-center">
            <p className="text-muted-foreground">[Upload Area]</p>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
