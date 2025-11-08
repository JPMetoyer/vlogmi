"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Play } from "lucide-react"

export default function ReviewPage() {
  const [activeTab, setActiveTab] = useState("hook")

  const clips = [
    { name: "Clip 1 - Opening Hook", duration: "0:15", thumbnail: "gray" },
    { name: "Clip 2 - Main Point", duration: "0:22", thumbnail: "gray" },
    { name: "Clip 3 - Funny Moment", duration: "0:18", thumbnail: "gray" },
    { name: "Clip 4 - Tutorial Step", duration: "0:30", thumbnail: "gray" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Review</h1>
          <p className="text-muted-foreground">Review and fine-tune AI-generated clips</p>
        </div>

        <div className="grid grid-cols-12 gap-4 h-[calc(100vh-180px)]">
          {/* Left Panel - Clips List */}
          <Card className="col-span-3 p-4 overflow-y-auto">
            <h3 className="font-semibold mb-3">Generated Clips</h3>
            <div className="space-y-2">
              {clips.map((clip, i) => (
                <div key={i} className="p-3 bg-muted rounded cursor-pointer hover:bg-muted/70 transition-colors">
                  <div className="w-full h-20 bg-background rounded mb-2 flex items-center justify-center">
                    <Play className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm font-medium">{clip.name}</p>
                  <p className="text-xs text-muted-foreground">{clip.duration}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Center Panel - Video Player */}
          <Card className="col-span-6 p-6">
            <div className="h-full flex flex-col">
              <div className="flex-1 bg-muted rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <Play className="w-16 h-16 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">[Video Player]</p>
                </div>
              </div>
              {/* Timeline */}
              <div className="space-y-2">
                <div className="h-16 bg-muted rounded flex items-center justify-center">
                  <p className="text-sm text-muted-foreground">[Timeline with Heatmap]</p>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 h-2 bg-primary/30 rounded" />
                  <div className="flex-1 h-2 bg-primary/60 rounded" />
                  <div className="flex-1 h-2 bg-primary/90 rounded" />
                  <div className="flex-1 h-2 bg-primary rounded" />
                </div>
              </div>
            </div>
          </Card>

          {/* Right Panel - Editing Options */}
          <Card className="col-span-3 p-4 overflow-y-auto">
            <div className="flex border-b border-border mb-4">
              <button
                className={`flex-1 py-2 text-sm ${
                  activeTab === "style" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
                }`}
                onClick={() => setActiveTab("style")}
              >
                Style
              </button>
              <button
                className={`flex-1 py-2 text-sm ${
                  activeTab === "hook" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
                }`}
                onClick={() => setActiveTab("hook")}
              >
                Hook
              </button>
              <button
                className={`flex-1 py-2 text-sm ${
                  activeTab === "variants" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"
                }`}
                onClick={() => setActiveTab("variants")}
              >
                Variants
              </button>
            </div>

            {activeTab === "style" && (
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Dynamic Cuts
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Smooth Fade
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Jump Cut
                </Button>
              </div>
            )}

            {activeTab === "hook" && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium mb-1 block">Caption</label>
                  <Textarea
                    placeholder="Enter caption..."
                    className="resize-none"
                    rows={3}
                    defaultValue="Check out this amazing moment!"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Hook</label>
                  <Textarea
                    placeholder="Enter hook..."
                    className="resize-none"
                    rows={2}
                    defaultValue="You won't believe what happens next"
                  />
                </div>
              </div>
            )}

            {activeTab === "variants" && (
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Variant A (Original)
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Variant B (Fast)
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Variant C (Zoomed)
                </Button>
              </div>
            )}

            <Button className="w-full mt-6">Save Changes</Button>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
