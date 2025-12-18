"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown, Plus, Loader2, Eye, Edit, Trash2, CheckCircle } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface DisasterOperation {
  id: number
  incident_number: string
  type: string
  location: string
  affected_families: number
  affected_persons: number
  status: "Active" | "Resolved" | "Monitoring"
  priority: "High" | "Medium" | "Low"
  incident_date: string
  description?: string
  estimated_damage?: string
  casualties?: number
  injured?: number
  evacuees?: number
  response_actions?: string
  missing?: number
  evacuation_centers?: number
  reported_by?: string
  incident_commander?: string
}

interface Statistics {
  total_incidents: number
  active_operations: number
  monitoring: number
  total_affected_families: number
}

interface FormData {
  type: string
  location: string
  affected_families: string
  affected_persons: string
  status: string
  priority: string
  incident_date: string
  description: string
  response_actions: string
  estimated_damage: string
  casualties: string
  injured: string
  missing: string
  evacuation_centers: string
  evacuees: string
  reported_by: string
  incident_commander: string
}

export default function OMDOperationsPage() {
  const [operations, setOperations] = useState<DisasterOperation[]>([])
  const [statistics, setStatistics] = useState<Statistics>({
    total_incidents: 0,
    active_operations: 0,
    monitoring: 0,
    total_affected_families: 0,
  })
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [viewingOperation, setViewingOperation] = useState<DisasterOperation | null>(null)
  const [updatingStatus, setUpdatingStatus] = useState<DisasterOperation | null>(null)
  const [newStatus, setNewStatus] = useState<string>("")
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  const [formData, setFormData] = useState<FormData>({
    type: "",
    location: "",
    affected_families: "0",
    affected_persons: "0",
    status: "Monitoring",
    priority: "Medium",
    incident_date: new Date().toISOString().split("T")[0],
    description: "",
    response_actions: "",
    estimated_damage: "0",
    casualties: "0",
    injured: "0",
    missing: "0",
    evacuation_centers: "0",
    evacuees: "0",
    reported_by: "",
    incident_commander: "",
  })

  const columns: ColumnDef<DisasterOperation>[] = [
    {
      accessorKey: "incident_number",
      header: "Incident #",
    },
    {
      accessorKey: "type",
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            Disaster Type
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
    },
    {
      accessorKey: "location",
      header: "Location",
    },
    {
      accessorKey: "affected_families",
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            Affected Families
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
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
          <Badge variant={status === "Active" ? "default" : status === "Resolved" ? "secondary" : "outline"}>
            {status}
          </Badge>
        )
      },
    },
    {
      accessorKey: "incident_date",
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
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const operation = row.original
        return (
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => handleView(operation)} title="View Details">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handleOpenEditDialog(operation)} title="Edit">
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handleOpenStatusDialog(operation)} title="Update Status">
              <CheckCircle className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handleOpenDeleteDialog(operation.id)} title="Delete">
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        )
      },
    },
  ]

  const fetchOperations = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/omd")
      const result = await response.json()

      if (result.success) {
        setOperations(result.data)
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to fetch operations",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch disaster operations",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchStatistics = async () => {
    try {
      const response = await fetch("/api/omd/statistics")
      const result = await response.json()

      if (result.success) {
        setStatistics(result.data)
      }
    } catch (error) {
      console.error("Statistics fetch error:", error)
    }
  }

  useEffect(() => {
    fetchOperations()
    fetchStatistics()
  }, [])

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.type || !formData.location) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)

    try {
      const url = editingId ? `/api/omd/${editingId}` : `/api/omd`
      const method = editingId ? "PUT" : "POST"

      const payload = {
        type: formData.type,
        location: formData.location,
        affected_families: Number.parseInt(formData.affected_families) || 0,
        affected_persons: Number.parseInt(formData.affected_persons) || 0,
        status: formData.status,
        priority: formData.priority,
        incident_date: formData.incident_date,
        description: formData.description || null,
        response_actions: formData.response_actions || null,
        estimated_damage: formData.estimated_damage ? Number.parseFloat(formData.estimated_damage) : null,
        casualties: formData.casualties ? Number.parseInt(formData.casualties) : null,
        injured: formData.injured ? Number.parseInt(formData.injured) : null,
        missing: formData.missing ? Number.parseInt(formData.missing) : null,
        evacuation_centers: formData.evacuation_centers ? Number.parseInt(formData.evacuation_centers) : null,
        evacuees: formData.evacuees ? Number.parseInt(formData.evacuees) : null,
        reported_by: formData.reported_by || null,
        incident_commander: formData.incident_commander || null,
      }

      console.log("[v0] Submitting form with payload:", payload)

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json()

      console.log("[v0] Submit response:", result)

      if (result.success) {
        toast({
          title: "Success",
          description: editingId
            ? "Disaster operation updated successfully"
            : "Disaster operation created successfully",
        })
        setDialogOpen(false)
        fetchOperations()
        fetchStatistics()
        // Reset form
        setEditingId(null)
        setFormData({
          type: "",
          location: "",
          affected_families: "0",
          affected_persons: "0",
          status: "Monitoring",
          priority: "Medium",
          incident_date: new Date().toISOString().split("T")[0],
          description: "",
          response_actions: "",
          estimated_damage: "0",
          casualties: "0",
          injured: "0",
          missing: "0",
          evacuation_centers: "0",
          evacuees: "0",
          reported_by: "",
          incident_commander: "",
        })
      } else {
        const errorMessage = result.errors
          ? Object.entries(result.errors)
              .map(([field, msgs]) => `${field}: ${(msgs as string[]).join(", ")}`)
              .join("\n")
          : result.message || "Failed to save operation"

        console.error("[v0] Validation errors:", result.errors)

        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("[v0] Submit error:", error)
      toast({
        title: "Error",
        description: "Failed to submit disaster operation",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleView = (operation: DisasterOperation) => {
    setViewingOperation(operation)
    setIsViewDialogOpen(true)
  }

  const handleOpenEditDialog = (operation: DisasterOperation) => {
    setEditingId(operation.id)
    setFormData({
      type: operation.type,
      location: operation.location,
      affected_families: operation.affected_families.toString(),
      affected_persons: operation.affected_persons.toString(),
      status: operation.status,
      priority: operation.priority,
      incident_date: operation.incident_date,
      description: operation.description || "",
      response_actions: operation.response_actions || "",
      estimated_damage: operation.estimated_damage?.replace(/[₱,]/g, "") || "0",
      casualties: operation.casualties?.toString() || "0",
      injured: operation.injured?.toString() || "0",
      missing: operation.missing?.toString() || "0",
      evacuation_centers: operation.evacuation_centers?.toString() || "0",
      evacuees: operation.evacuees?.toString() || "0",
      reported_by: operation.reported_by || "",
      incident_commander: operation.incident_commander || "",
    })
    setDialogOpen(true)
  }

  const handleOpenDeleteDialog = (id: number) => {
    setDeletingId(id)
    setIsDeleteDialogOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (!deletingId) return

    try {
      const response = await fetch(`/api/omd/${deletingId}`, { method: "DELETE" })
      const result = await response.json()

      if (result.success) {
        toast({
          title: "Success",
          description: "Disaster operation deleted successfully",
        })
        fetchOperations()
        fetchStatistics()
      } else {
        throw new Error(result.message)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete operation",
        variant: "destructive",
      })
    } finally {
      setIsDeleteDialogOpen(false)
      setDeletingId(null)
    }
  }

  const handleOpenStatusDialog = (operation: DisasterOperation) => {
    setUpdatingStatus(operation)
    setNewStatus(operation.status)
    setIsStatusDialogOpen(true)
  }

  const handleUpdateStatus = async () => {
    if (!updatingStatus || !newStatus) return

    try {
      const response = await fetch(`/api/omd/${updatingStatus.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Success",
          description: "Operation status updated successfully",
        })
        fetchOperations()
        fetchStatistics()
      } else {
        throw new Error(result.message)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive",
      })
    } finally {
      setIsStatusDialogOpen(false)
      setUpdatingStatus(null)
      setNewStatus("")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Disaster Operations</h1>
          <p className="text-muted-foreground">Monitor and manage disaster response operations</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Report Incident
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statistics.total_incidents}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Operations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{statistics.active_operations}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Affected Families</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statistics.total_affected_families.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Monitoring</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{statistics.monitoring}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Operations List</CardTitle>
          <CardDescription>View and manage all disaster operations</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={operations} searchKey="type" searchPlaceholder="Search incidents..." />
          {operations.length > 0 && (
            <div className="mt-4 text-sm text-muted-foreground">Showing {operations.length} operation(s)</div>
          )}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Operation" : "Report New Disaster Incident"}</DialogTitle>
            <DialogDescription>
              {editingId ? "Update disaster operation details" : "Fill in the details of the disaster incident"}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Disaster Type *</Label>
                <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Flooding">Flooding</SelectItem>
                    <SelectItem value="Fire Incident">Fire Incident</SelectItem>
                    <SelectItem value="Landslide">Landslide</SelectItem>
                    <SelectItem value="Typhoon Warning">Typhoon Warning</SelectItem>
                    <SelectItem value="Earthquake">Earthquake</SelectItem>
                    <SelectItem value="Drought">Drought</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  placeholder="e.g., Barangay Riverside"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="incident_date">Incident Date *</Label>
                <Input
                  id="incident_date"
                  type="date"
                  value={formData.incident_date}
                  onChange={(e) => handleInputChange("incident_date", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status *</Label>
                <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Monitoring">Monitoring</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority *</Label>
                <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="affected_families">Affected Families</Label>
                <Input
                  id="affected_families"
                  type="number"
                  value={formData.affected_families}
                  onChange={(e) => handleInputChange("affected_families", e.target.value)}
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="affected_persons">Affected Persons</Label>
                <Input
                  id="affected_persons"
                  type="number"
                  value={formData.affected_persons}
                  onChange={(e) => handleInputChange("affected_persons", e.target.value)}
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="casualties">Casualties</Label>
                <Input
                  id="casualties"
                  type="number"
                  value={formData.casualties}
                  onChange={(e) => handleInputChange("casualties", e.target.value)}
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="injured">Injured</Label>
                <Input
                  id="injured"
                  type="number"
                  value={formData.injured}
                  onChange={(e) => handleInputChange("injured", e.target.value)}
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="missing">Missing</Label>
                <Input
                  id="missing"
                  type="number"
                  value={formData.missing}
                  onChange={(e) => handleInputChange("missing", e.target.value)}
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="evacuees">Evacuees</Label>
                <Input
                  id="evacuees"
                  type="number"
                  value={formData.evacuees}
                  onChange={(e) => handleInputChange("evacuees", e.target.value)}
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="evacuation_centers">Evacuation Centers</Label>
                <Input
                  id="evacuation_centers"
                  type="number"
                  value={formData.evacuation_centers}
                  onChange={(e) => handleInputChange("evacuation_centers", e.target.value)}
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="estimated_damage">Estimated Damage (₱)</Label>
                <Input
                  id="estimated_damage"
                  type="number"
                  value={formData.estimated_damage}
                  onChange={(e) => handleInputChange("estimated_damage", e.target.value)}
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reported_by">Reported By</Label>
                <Input
                  id="reported_by"
                  value={formData.reported_by}
                  onChange={(e) => handleInputChange("reported_by", e.target.value)}
                  placeholder="Name of reporter"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="incident_commander">Incident Commander</Label>
                <Input
                  id="incident_commander"
                  value={formData.incident_commander}
                  onChange={(e) => handleInputChange("incident_commander", e.target.value)}
                  placeholder="Name of commander"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                placeholder="Detailed description of the incident..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="response_actions">Response Actions</Label>
              <Textarea
                id="response_actions"
                value={formData.response_actions}
                onChange={(e) => handleInputChange("response_actions", e.target.value)}
                placeholder="Actions taken or planned..."
                rows={3}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setDialogOpen(false)
                  setEditingId(null)
                }}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editingId ? "Update Operation" : "Submit Report"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Operation Details</DialogTitle>
            <DialogDescription>Disaster operation information</DialogDescription>
          </DialogHeader>

          {viewingOperation && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Incident Number</Label>
                  <p className="font-medium">{viewingOperation.incident_number}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Incident Date</Label>
                  <p className="font-medium">{viewingOperation.incident_date}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Disaster Type</Label>
                  <p className="font-medium">{viewingOperation.type}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Location</Label>
                  <p className="font-medium">{viewingOperation.location}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <div className="mt-1">
                    <Badge
                      variant={
                        viewingOperation.status === "Active"
                          ? "default"
                          : viewingOperation.status === "Resolved"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {viewingOperation.status}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Priority</Label>
                  <div className="mt-1">
                    <Badge
                      variant={
                        viewingOperation.priority === "High"
                          ? "destructive"
                          : viewingOperation.priority === "Medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {viewingOperation.priority}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Affected Families</Label>
                  <p className="font-medium text-lg">{viewingOperation.affected_families.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Affected Persons</Label>
                  <p className="font-medium text-lg">{viewingOperation.affected_persons.toLocaleString()}</p>
                </div>
              </div>

              {(viewingOperation.casualties || viewingOperation.injured) && (
                <div className="grid grid-cols-3 gap-4">
                  {viewingOperation.casualties ? (
                    <div>
                      <Label className="text-muted-foreground">Casualties</Label>
                      <p className="font-medium text-red-600">{viewingOperation.casualties}</p>
                    </div>
                  ) : null}
                  {viewingOperation.injured ? (
                    <div>
                      <Label className="text-muted-foreground">Injured</Label>
                      <p className="font-medium text-orange-600">{viewingOperation.injured}</p>
                    </div>
                  ) : null}
                  {viewingOperation.evacuees ? (
                    <div>
                      <Label className="text-muted-foreground">Evacuees</Label>
                      <p className="font-medium">{viewingOperation.evacuees}</p>
                    </div>
                  ) : null}
                </div>
              )}

              {viewingOperation.estimated_damage && (
                <div>
                  <Label className="text-muted-foreground">Estimated Damage</Label>
                  <p className="font-medium text-lg">{viewingOperation.estimated_damage}</p>
                </div>
              )}

              {viewingOperation.description && (
                <div>
                  <Label className="text-muted-foreground">Description</Label>
                  <p className="font-medium">{viewingOperation.description}</p>
                </div>
              )}

              {viewingOperation.response_actions && (
                <div>
                  <Label className="text-muted-foreground">Response Actions</Label>
                  <p className="font-medium">{viewingOperation.response_actions}</p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this disaster operation record. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Update Status Dialog */}
      <Dialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Update Operation Status</DialogTitle>
            <DialogDescription>Change the status of this disaster operation</DialogDescription>
          </DialogHeader>

          {updatingStatus && (
            <div className="space-y-4">
              <div>
                <Label className="text-muted-foreground">Incident Number</Label>
                <p className="font-medium">{updatingStatus.incident_number}</p>
              </div>

              <div>
                <Label className="text-muted-foreground">Location</Label>
                <p className="font-medium">{updatingStatus.location}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">New Status *</Label>
                <Select value={newStatus} onValueChange={setNewStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Monitoring">Monitoring</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsStatusDialogOpen(false)
                setUpdatingStatus(null)
                setNewStatus("")
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdateStatus} disabled={!newStatus}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
