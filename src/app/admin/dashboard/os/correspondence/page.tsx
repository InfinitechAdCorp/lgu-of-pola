"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

interface Correspondence {
  id: string
  subject: string
  from: string
  to: string
  type: "Incoming" | "Outgoing"
  status: "Pending" | "Processed" | "Archived"
  date: string
}

const columns: ColumnDef<Correspondence>[] = [
  {
    accessorKey: "subject",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Subject
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "from",
    header: "From",
  },
  {
    accessorKey: "to",
    header: "To",
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue("type") as string
      return <Badge variant={type === "Incoming" ? "default" : "secondary"}>{type}</Badge>
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge variant={status === "Pending" ? "outline" : status === "Processed" ? "default" : "secondary"}>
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
]

const data: Correspondence[] = [
  {
    id: "1",
    subject: "Budget Approval Request",
    from: "Municipal Treasurer",
    to: "Sanggunian Bayan",
    type: "Incoming",
    status: "Pending",
    date: "2024-04-05",
  },
  {
    id: "2",
    subject: "Infrastructure Project Endorsement",
    from: "Sanggunian Bayan",
    to: "Provincial Government",
    type: "Outgoing",
    status: "Processed",
    date: "2024-03-28",
  },
  {
    id: "3",
    subject: "Resolution No. 2024-015",
    from: "Committee on Finance",
    to: "Municipal Mayor",
    type: "Incoming",
    status: "Processed",
    date: "2024-03-20",
  },
  {
    id: "4",
    subject: "Annual Report Submission",
    from: "Sanggunian Secretary",
    to: "DILG Office",
    type: "Outgoing",
    status: "Archived",
    date: "2024-02-15",
  },
]

export default function OSCorrespondencePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Correspondence Management</h1>
          <p className="text-muted-foreground">Track Sanggunian correspondence and communications</p>
        </div>
        <Button>New Correspondence</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Incoming</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Outgoing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Correspondence List</CardTitle>
          <CardDescription>View and manage all Sanggunian correspondence</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="subject" searchPlaceholder="Search correspondence..." />
        </CardContent>
      </Card>
    </div>
  )
}
