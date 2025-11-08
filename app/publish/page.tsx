"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Check } from "lucide-react"

export default function PublishPage() {
  const [scheduleType, setScheduleType] = useState<"now" | "later">("now")

  const platforms = [
    { name: "TikTok", connected: true },
    { name: "Instagram Reels", connected: true },
    { name: "YouTube Shorts", connected: false },
  ]

  const thumbnails = [
    { id: 1, selected: true },
    { id: 2, selected: false },
    { id: 3, selected: false },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Publish</h1>
          <p className="text-muted-foreground">Post or schedule clips to social platforms</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Connected Accounts */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Connected Accounts</h3>
              <div className="space-y-3">
                {platforms.map((platform) => (
                  <div key={platform.name} className="flex items-center justify-between p-3 bg-muted rounded">
                    <span className="text-sm font-medium">{platform.name}</span>
                    {platform.connected ? (
                      <span className="flex items-center gap-1 text-xs text-primary">
                        <Check className="w-4 h-4" />
                        Connected
                      </span>
                    ) : (
                      <Button variant="outline" size="sm">
                        Connect
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Scheduling */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Schedule</h3>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button
                    variant={scheduleType === "now" ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => setScheduleType("now")}
                  >
                    Post Now
                  </Button>
                  <Button
                    variant={scheduleType === "later" ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => setScheduleType("later")}
                  >
                    Schedule Later
                  </Button>
                </div>
                {scheduleType === "later" && (
                  <div className="space-y-2">
                    <Input type="date" />
                    <Input type="time" />
                  </div>
                )}
              </div>
            </Card>

            {/* Caption Editor */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Caption</h3>
              <Textarea
                placeholder="Write your caption..."
                className="resize-none mb-3"
                rows={5}
                defaultValue="Check out this amazing clip! 🔥"
              />
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">#viral</span>
                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">#trending</span>
                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">#fyp</span>
                <Button variant="ghost" size="sm" className="text-xs">
                  + Add hashtag
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Preview */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Preview</h3>
              <div className="aspect-[9/16] max-w-xs mx-auto bg-muted rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">[Video Preview]</p>
              </div>
            </Card>

            {/* Thumbnail Selection */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Thumbnail</h3>
              <p className="text-sm text-muted-foreground mb-3">Choose an AI-suggested thumbnail</p>
              <div className="grid grid-cols-3 gap-2">
                {thumbnails.map((thumb) => (
                  <div
                    key={thumb.id}
                    className={`aspect-video bg-muted rounded cursor-pointer border-2 ${
                      thumb.selected ? "border-primary" : "border-transparent"
                    }`}
                  >
                    {thumb.selected && (
                      <div className="w-full h-full flex items-center justify-center">
                        <Check className="w-6 h-6 text-primary" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Publish Button */}
            <Button className="w-full" size="lg">
              {scheduleType === "now" ? "Publish Now" : "Schedule Post"}
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
