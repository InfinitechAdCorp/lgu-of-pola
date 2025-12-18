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
  { id: "1", title: "Tourism Development Plan", type: "Plan", date: "2024-01-15", status: "Active" },
  { id: "2", title: "Visitor Statistics Report", type: "Report", date: "2024-01-14", status: "Completed" },
  { id: "3", title: "Tourist Spot Guidelines", type: "Guidelines", date: "2024-01-13", status: "Active" },
]

export default function TourismDocuments() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Tourism Documents</h1>
        <p className="text-muted-foreground">Manage tourism office documents and visitor records</p>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  )
}
