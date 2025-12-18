import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Plus } from "lucide-react"

export default function ReportsPage() {
  const reports = [
    {
      id: 1,
      title: "Monthly Financial Report",
      period: "December 2024",
      date: "2024-12-15",
      type: "Financial",
      status: "Completed",
    },
    {
      id: 2,
      title: "Budget Analysis Q4",
      period: "Q4 2024",
      date: "2024-12-10",
      type: "Budget",
      status: "Completed",
    },
    {
      id: 3,
      title: "Expense Report",
      period: "November 2024",
      date: "2024-11-30",
      type: "Expense",
      status: "Completed",
    },
    {
      id: 4,
      title: "Revenue Analysis",
      period: "Q3 2024",
      date: "2024-09-30",
      type: "Revenue",
      status: "Completed",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Reports</h1>
          <p className="text-muted-foreground">View and manage all financial reports</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Generate Report
        </Button>
      </div>

      <div className="grid gap-4">
        {reports.map((report) => (
          <Card key={report.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{report.title}</CardTitle>
                    <CardDescription>
                      {report.period} • {report.type}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6 text-sm">
                <span className="text-muted-foreground">Generated: {report.date}</span>
                <span className="px-2 py-1 rounded-full bg-green-500/10 text-green-600 text-xs font-medium">
                  {report.status}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
