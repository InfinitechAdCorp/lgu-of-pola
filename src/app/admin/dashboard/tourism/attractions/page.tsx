"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

interface Attraction {
  id: string
  name: string
  type: string
  visitors: number
  rating: number
  status: "Open" | "Closed" | "Under Maintenance"
  location: string
}

const columns: ColumnDef<Attraction>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Attraction Name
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
    accessorKey: "visitors",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Monthly Visitors
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "rating",
    header: "Rating",
    cell: ({ row }) => {
      return <span>⭐ {row.getValue("rating")}/5</span>
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge variant={status === "Open" ? "default" : status === "Closed" ? "destructive" : "outline"}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "location",
    header: "Location",
  },
]

const data: Attraction[] = [
  {
    id: "1",
    name: "Paradise Beach Resort",
    type: "Beach",
    visitors: 3500,
    rating: 4.8,
    status: "Open",
    location: "Barangay Paradise",
  },
  {
    id: "2",
    name: "Mount Vista Hiking Trail",
    type: "Mountain",
    visitors: 1200,
    rating: 4.5,
    status: "Open",
    location: "Barangay Highland",
  },
  {
    id: "3",
    name: "Heritage Museum",
    type: "Museum",
    visitors: 800,
    rating: 4.3,
    status: "Open",
    location: "Town Center",
  },
  {
    id: "4",
    name: "Sunset Viewpoint",
    type: "Scenic Spot",
    visitors: 2000,
    rating: 4.9,
    status: "Under Maintenance",
    location: "Barangay Hilltop",
  },
  {
    id: "5",
    name: "Crystal Falls",
    type: "Waterfall",
    visitors: 2500,
    rating: 4.7,
    status: "Open",
    location: "Barangay Riverside",
  },
]

export default function TourismAttractionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tourist Attractions</h1>
          <p className="text-muted-foreground">Manage tourist destinations and attractions</p>
        </div>
        <Button>Add New Attraction</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Attractions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Open Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Monthly Visitors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">10,000</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6⭐</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attractions List</CardTitle>
          <CardDescription>View and manage all tourist attractions</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Search attractions..." />
        </CardContent>
      </Card>
    </div>
  )
}
