import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Cloud, Upload } from "lucide-react"

export default function IngestPage() {
  const uploadedFiles = [
    {
      name: "summer_vlog_2024.mp4",
      duration: "24:13",
      size: "1.2 GB",
      status: "Ready",
    },
    {
      name: "beach_day_raw.mov",
      duration: "18:45",
      size: "892 MB",
      status: "Processing",
    },
    {
      name: "interview_footage.mp4",
      duration: "42:30",
      size: "2.1 GB",
      status: "Ready",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Ingest</h1>
          <p className="text-muted-foreground">Upload and manage raw video content</p>
        </div>

        {/* Upload Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                <Cloud className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">Connect Source</h3>
              <p className="text-sm text-muted-foreground">Link Dropbox, Google Drive, or other cloud storage</p>
            </div>
          </Card>

          <Card className="p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                <Upload className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">Direct Upload</h3>
              <p className="text-sm text-muted-foreground">Drag & drop files or browse from your computer</p>
            </div>
          </Card>
        </div>

        {/* Files Table */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Uploaded Files</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Apply Preset
              </Button>
              <Button size="sm">Start Processing</Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Duration</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Size</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {uploadedFiles.map((file, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="py-3 px-4 text-sm">{file.name}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{file.duration}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{file.size}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded text-xs ${
                          file.status === "Ready" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {file.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
