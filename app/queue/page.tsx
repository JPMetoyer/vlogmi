import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function QueuePage() {
  const queueItems = [
    {
      name: "summer_vlog_2024.mp4",
      progress: 75,
      stage: "Rendering",
      stages: {
        transcribing: 100,
        scoring: 100,
        cutting: 100,
        rendering: 75,
      },
    },
    {
      name: "beach_day_raw.mov",
      progress: 40,
      stage: "Scoring",
      stages: {
        transcribing: 100,
        scoring: 40,
        cutting: 0,
        rendering: 0,
      },
    },
    {
      name: "interview_footage.mp4",
      progress: 15,
      stage: "Transcribing",
      stages: {
        transcribing: 15,
        scoring: 0,
        cutting: 0,
        rendering: 0,
      },
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Queue</h1>
          <p className="text-muted-foreground">AI processing progress for uploaded videos</p>
        </div>

        <Card className="p-6">
          <div className="space-y-6">
            {queueItems.map((item, i) => (
              <div key={i} className="pb-6 border-b border-border last:border-0 last:pb-0">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium mb-1">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {item.stage} • {item.progress}%
                    </p>
                  </div>
                  {item.progress < 100 && (
                    <Button variant="outline" size="sm">
                      Pause
                    </Button>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all" style={{ width: `${item.progress}%` }} />
                  </div>
                </div>

                {/* Stage Pills */}
                <div className="flex gap-2">
                  <div className="flex-1">
                    <div
                      className={`px-3 py-2 rounded text-xs text-center ${
                        item.stages.transcribing === 100
                          ? "bg-primary/20 text-primary"
                          : item.stages.transcribing > 0
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      Transcribing {item.stages.transcribing > 0 && `(${item.stages.transcribing}%)`}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div
                      className={`px-3 py-2 rounded text-xs text-center ${
                        item.stages.scoring === 100
                          ? "bg-primary/20 text-primary"
                          : item.stages.scoring > 0
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      Scoring {item.stages.scoring > 0 && `(${item.stages.scoring}%)`}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div
                      className={`px-3 py-2 rounded text-xs text-center ${
                        item.stages.cutting === 100
                          ? "bg-primary/20 text-primary"
                          : item.stages.cutting > 0
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      Cutting {item.stages.cutting > 0 && `(${item.stages.cutting}%)`}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div
                      className={`px-3 py-2 rounded text-xs text-center ${
                        item.stages.rendering === 100
                          ? "bg-primary/20 text-primary"
                          : item.stages.rendering > 0
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      Rendering {item.stages.rendering > 0 && `(${item.stages.rendering}%)`}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
