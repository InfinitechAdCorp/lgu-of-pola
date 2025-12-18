"use client"

import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { ArrowUpDown } from "lucide-react"

type Document = {
  id: string
  title: string
  type: string
  date: string
  status: string
}

const columns: ColumnDef<Document>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Document Title <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
]

const data: Document[] = [
  { id: "1", title: "Municipal Ordinance No. 2024-01", type: "Ordinance", date: "2024-01-15", status: "Approved" },
  { id: "2", title: "Resolution No. 2024-001", type: "Resolution", date: "2024-01-14", status: "Approved" },
  { id: "3", title: "Session Minutes", type: "Minutes", date: "2024-01-13", status: "Active" },
]

export default function OSDocuments() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">OS Documents</h1>
        <p className="text-muted-foreground">Manage Sanggunian documents and legislative records</p>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  )
}
