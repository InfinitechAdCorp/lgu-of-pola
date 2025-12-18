"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

interface Building {
  id: string
  name: string
  type: string
  budget: string
  status: "Approved" | "Pending" | "Under Construction" | "Completed"
  location: string
  startDate: string
}

const columns: ColumnDef<Building>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Building Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "location",
    header: "Location",
  },
  {
    accessorKey: "budget",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Budget
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge variant={status === "Under Construction" ? "default" : status === "Completed" ? "secondary" : "outline"}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "startDate",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Start Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
]

const data: Building[] = [
  {
    id: "1",
    name: "New Municipal Hall Extension",
    type: "Government Building",
    budget: "₱45,000,000",
    status: "Under Construction",
    location: "Town Center",
    startDate: "2024-01-15",
  },
  {
    id: "2",
    name: "Community Health Center",
    type: "Health Facility",
    budget: "₱25,000,000",
    status: "Approved",
    location: "Barangay Paradise",
    startDate: "2024-06-01",
  },
  {
    id: "3",
    name: "Multi-Purpose Sports Complex",
    type: "Sports Facility",
    budget: "₱60,000,000",
    status: "Pending",
    location: "Barangay Highland",
    startDate: "2024-08-01",
  },
  {
    id: "4",
    name: "Public Market Renovation",
    type: "Commercial",
    budget: "₱35,000,000",
    status: "Completed",
    location: "Town Center",
    startDate: "2023-09-01",
  },
]

export default function BMBBuildingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Building Projects & Budget</h1>
          <p className="text-muted-foreground">Manage construction projects and municipal budget</p>
        </div>
        <Button>Add New Project</Button>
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
            <CardTitle className="text-sm font-medium">Under Construction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱165M</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Building Projects List</CardTitle>
          <CardDescription>View and manage all building projects</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Search projects..." />
        </CardContent>
      </Card>
    </div>
  )
}
