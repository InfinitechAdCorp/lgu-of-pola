"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

interface Campaign {
  id: string
  name: string
  description: string
  participants: number
  status: "Scheduled" | "Ongoing" | "Completed"
  location: string
  date: string
}

const columns: ColumnDef<Campaign>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Campaign Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "participants",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Participants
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
        <Badge variant={status === "Ongoing" ? "default" : status === "Completed" ? "secondary" : "outline"}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "location",
    header: "Location",
  },
  {
    accessorKey: "date",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
]

const data: Campaign[] = [
  {
    id: "1",
    name: "Community Vaccination Drive",
    description: "COVID-19 and flu vaccination campaign",
    participants: 1500,
    status: "Completed",
    location: "Municipal Gymnasium",
    date: "2024-03-15",
  },
  {
    id: "2",
    name: "Maternal Health Program",
    description: "Pre-natal and post-natal care services",
    participants: 320,
    status: "Ongoing",
    location: "Health Center",
    date: "2024-04-01",
  },
  {
    id: "3",
    name: "Dengue Prevention Campaign",
    description: "Community awareness and mosquito control",
    participants: 800,
    status: "Ongoing",
    location: "All Barangays",
    date: "2024-03-20",
  },
  {
    id: "4",
    name: "Mental Health Awareness",
    description: "Counseling and mental health services",
    participants: 250,
    status: "Scheduled",
    location: "Municipal Hall",
    date: "2024-05-10",
  },
  {
    id: "5",
    name: "Nutrition Month Celebration",
    description: "Nutrition education and food distribution",
    participants: 2000,
    status: "Completed",
    location: "Town Plaza",
    date: "2024-07-15",
  },
]

export default function MHOCampaignsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Health Campaigns</h1>
          <p className="text-muted-foreground">Manage and track health programs and campaigns</p>
        </div>
        <Button>Schedule Campaign</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Ongoing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Participants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4,870</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Campaigns List</CardTitle>
          <CardDescription>View and manage all health campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Search campaigns..." />
        </CardContent>
      </Card>
    </div>
  )
}
