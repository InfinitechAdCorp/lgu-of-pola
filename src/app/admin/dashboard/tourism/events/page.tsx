"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

interface Event {
  id: string
  name: string
  description: string
  attendees: number
  status: "Upcoming" | "Ongoing" | "Completed"
  date: string
  venue: string
}

const columns: ColumnDef<Event>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Event Name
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
    accessorKey: "attendees",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Attendees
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
  {
    accessorKey: "venue",
    header: "Venue",
  },
]

const data: Event[] = [
  {
    id: "1",
    name: "Town Fiesta",
    description: "Annual town celebration with cultural performances",
    attendees: 15000,
    status: "Upcoming",
    date: "2024-05-15",
    venue: "Town Plaza",
  },
  {
    id: "2",
    name: "Beach Festival",
    description: "Summer beach party and sports competition",
    attendees: 5000,
    status: "Completed",
    date: "2024-03-20",
    venue: "Paradise Beach",
  },
  {
    id: "3",
    name: "Food & Culture Expo",
    description: "Local cuisine and cultural showcase",
    attendees: 3000,
    status: "Ongoing",
    date: "2024-04-10",
    venue: "Municipal Gym",
  },
  {
    id: "4",
    name: "Harvest Festival",
    description: "Celebration of agricultural bounty",
    attendees: 8000,
    status: "Upcoming",
    date: "2024-06-01",
    venue: "Agriculture Center",
  },
]

export default function TourismEventsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tourism Events</h1>
          <p className="text-muted-foreground">Manage and schedule tourism events</p>
        </div>
        <Button>Create Event</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Attendees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">31,000</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Ongoing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Events List</CardTitle>
          <CardDescription>View and manage all tourism events</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Search events..." />
        </CardContent>
      </Card>
    </div>
  )
}
