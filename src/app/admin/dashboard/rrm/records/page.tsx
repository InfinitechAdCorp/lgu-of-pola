"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

interface Record {
  id: string
  recordType: string
  title: string
  department: string
  dateCreated: string
  status: "Active" | "Archived" | "Pending"
  accessLevel: "Public" | "Internal" | "Confidential"
}

const columns: ColumnDef<Record>[] = [
  {
    accessorKey: "recordType",
    header: "Record Type",
  },
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Title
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
    accessorKey: "accessLevel",
    header: "Access Level",
    cell: ({ row }) => {
      const level = row.getValue("accessLevel") as string
      return (
        <Badge variant={level === "Public" ? "default" : level === "Internal" ? "secondary" : "outline"}>{level}</Badge>
      )
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return (
        <Badge variant={status === "Active" ? "default" : status === "Archived" ? "secondary" : "outline"}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "dateCreated",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Date Created
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
]

const data: Record[] = [
  {
    id: "1",
    recordType: "Resolution",
    title: "Municipal Resolution 2024-001",
    department: "Sanggunian",
    dateCreated: "2024-01-15",
    status: "Active",
    accessLevel: "Public",
  },
  {
    id: "2",
    recordType: "Ordinance",
    title: "Municipal Ordinance 2024-003",
    department: "Sanggunian",
    dateCreated: "2024-02-20",
    status: "Active",
    accessLevel: "Public",
  },
  {
    id: "3",
    recordType: "Contract",
    title: "Infrastructure Contract 2024-A",
    department: "MPDO",
    dateCreated: "2024-03-01",
    status: "Active",
    accessLevel: "Internal",
  },
  {
    id: "4",
    recordType: "Report",
    title: "Annual Budget Report 2023",
    department: "Accounting",
    dateCreated: "2024-01-05",
    status: "Archived",
    accessLevel: "Confidential",
  },
]

export default function RRMRecordsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Records Management</h1>
          <p className="text-muted-foreground">Manage municipal records and registry</p>
        </div>
        <Button>Add New Record</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Archived</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Public Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Records List</CardTitle>
          <CardDescription>View and manage all municipal records</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="title" searchPlaceholder="Search records..." />
        </CardContent>
      </Card>
    </div>
  )
}
