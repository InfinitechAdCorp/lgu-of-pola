"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

interface MonitoringItem {
  id: string
  project: string
  department: string
  progress: number
  status: "On Track" | "Delayed" | "At Risk" | "Completed"
  priority: "High" | "Medium" | "Low"
  lastUpdate: string
}

const columns: ColumnDef<MonitoringItem>[] = [
  {
    accessorKey: "project",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Project Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "department",
    header: "Department",
  },
  {
    accessorKey: "progress",
    header: "Progress",
    cell: ({ row }) => {
      return <span>{row.getValue("progress")}%</span>
    },
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => {
      const priority = row.getValue("priority") as string
      return (
        <Badge variant={priority === "High" ? "destructive" : priority === "Medium" ? "default" : "secondary"}>
          {priority}
        </Badge>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge variant={status === "On Track" ? "default" : status === "Completed" ? "secondary" : "outline"}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "lastUpdate",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Last Update
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
]

const data: MonitoringItem[] = [
  {
    id: "1",
    project: "Infrastructure Development Program",
    department: "MPDO",
    progress: 75,
    status: "On Track",
    priority: "High",
    lastUpdate: "2024-04-05",
  },
  {
    id: "2",
    project: "Social Welfare Support Initiative",
    department: "MSWDO",
    progress: 60,
    status: "Delayed",
    priority: "High",
    lastUpdate: "2024-04-03",
  },
  {
    id: "3",
    project: "Tourism Promotion Campaign",
    department: "Tourism",
    progress: 90,
    status: "On Track",
    priority: "Medium",
    lastUpdate: "2024-04-06",
  },
  {
    id: "4",
    project: "Health Services Expansion",
    department: "MHO",
    progress: 45,
    status: "At Risk",
    priority: "High",
    lastUpdate: "2024-04-01",
  },
]

export default function OMOMonitoringPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Project Monitoring</h1>
          <p className="text-muted-foreground">Monitor and oversee municipal projects and initiatives</p>
        </div>
        <Button>Add Monitoring Item</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">On Track</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">2</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">At Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">1</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">68%</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monitoring List</CardTitle>
          <CardDescription>View and track all municipal projects</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="project" searchPlaceholder="Search projects..." />
        </CardContent>
      </Card>
    </div>
  )
}
