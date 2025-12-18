"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown } from "lucide-react"

interface Program {
  id: string
  name: string
  description: string
  beneficiaries: number
  status: "Active" | "Completed" | "Planning"
  budget: string
  startDate: string
}

const columns: ColumnDef<Program>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Program Name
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
    accessorKey: "beneficiaries",
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Beneficiaries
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
        <Badge variant={status === "Active" ? "default" : status === "Completed" ? "secondary" : "outline"}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "budget",
    header: "Budget",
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

const data: Program[] = [
  {
    id: "1",
    name: "Farmer Training & Development",
    description: "Modern farming techniques and equipment training",
    beneficiaries: 450,
    status: "Active",
    budget: "₱5,000,000",
    startDate: "2024-01-15",
  },
  {
    id: "2",
    name: "Organic Farming Initiative",
    description: "Transition to organic agricultural methods",
    beneficiaries: 200,
    status: "Active",
    budget: "₱3,500,000",
    startDate: "2024-02-01",
  },
  {
    id: "3",
    name: "Seeds & Fertilizer Distribution",
    description: "Free seeds and fertilizer for small farmers",
    beneficiaries: 800,
    status: "Active",
    budget: "₱8,000,000",
    startDate: "2024-03-01",
  },
  {
    id: "4",
    name: "Farm Equipment Support",
    description: "Subsidized farm machinery rental",
    beneficiaries: 350,
    status: "Planning",
    budget: "₱10,000,000",
    startDate: "2024-06-01",
  },
]

export default function MAGOProgramsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Agricultural Programs</h1>
          <p className="text-muted-foreground">Manage agricultural development programs</p>
        </div>
        <Button>Add New Program</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Programs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Programs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Beneficiaries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,800</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₱26.5M</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Programs List</CardTitle>
          <CardDescription>View and manage all agricultural programs</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={data} searchKey="name" searchPlaceholder="Search programs..." />
        </CardContent>
      </Card>
    </div>
  )
}
