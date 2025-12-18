"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataTable } from "@/components/ui/data-table"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown, FileText, Eye, Edit, Trash2, CheckCircle } from "lucide-react"
import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/components/ui/use-toast"

interface PropertyAssessment {
  id: number | string
  property_id: string
  owner_name: string
  location: string
  property_type: string
  land_area: string
  market_value: string
  assessed_value: string
  assessment_level: string
  status: "Approved" | "Pending" | "Under Review" | "For Revision"
  assessment_year: string
  tax_declaration_no: string
  remarks?: string
}

interface FormData {
  owner_name: string
  location: string
  property_type: string
  land_area: string
  market_value: string
  assessment_level: string
  assessment_year: string
  remarks: string
}

export default function MAOAssessmentsPage() {
  const [assessments, setAssessments] = useState<PropertyAssessment[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | number | null>(null)
  const [viewingAssessment, setViewingAssessment] = useState<PropertyAssessment | null>(null)
  const [updatingStatus, setUpdatingStatus] = useState<PropertyAssessment | null>(null)
  const [newStatus, setNewStatus] = useState<string>("")
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()
  
  const [formData, setFormData] = useState<FormData>({
    owner_name: "",
    location: "",
    property_type: "Residential",
    land_area: "",
    market_value: "",
    assessment_level: "20%",
    assessment_year: new Date().getFullYear().toString(),
    remarks: ""
  })

  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    totalMarketValue: 0,
    totalAssessedValue: 0
  })

  useEffect(() => {
    fetchAssessments()
  }, [])

  const fetchAssessments = async () => {
    try {
      const response = await fetch(`/api/mao`)
      const result = await response.json()
      
      if (result.success) {
        setAssessments(result.data || [])
        calculateStats(result.data || [])
      }
    } catch (error) {
      console.error('Error fetching assessments:', error)
      toast({
        title: "Error",
        description: "Failed to fetch assessments",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (data: PropertyAssessment[]) => {
    const total = data.length
    const approved = data.filter(a => a.status === "Approved").length
    const pending = data.filter(a => a.status === "Pending").length
    const totalMarketValue = data.reduce((sum, a) => sum + parseFloat(a.market_value.replace(/[₱,]/g, '')), 0)
    const totalAssessedValue = data.reduce((sum, a) => sum + parseFloat(a.assessed_value.replace(/[₱,]/g, '')), 0)
    
    setStats({ total, approved, pending, totalMarketValue, totalAssessedValue })
  }

  const handleOpenDialog = (assessment?: PropertyAssessment) => {
    if (assessment) {
      setEditingId(String(assessment.id))
      setFormData({
        owner_name: assessment.owner_name,
        location: assessment.location,
        property_type: assessment.property_type,
        land_area: assessment.land_area.replace(/,/g, ''),
        market_value: assessment.market_value.replace(/[₱,]/g, ''),
        assessment_level: assessment.assessment_level,
        assessment_year: assessment.assessment_year,
        remarks: assessment.remarks || ""
      })
    } else {
      setEditingId(null)
      setFormData({
        owner_name: "",
        location: "",
        property_type: "Residential",
        land_area: "",
        market_value: "",
        assessment_level: "20%",
        assessment_year: new Date().getFullYear().toString(),
        remarks: ""
      })
    }
    setIsDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setEditingId(null)
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async () => {
    if (!formData.owner_name || !formData.location || !formData.land_area || !formData.market_value) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      })
      return
    }

    setSubmitting(true)

    try {
      const url = editingId ? `/api/mao/${editingId}` : `/api/mao`
      const method = editingId ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Success",
          description: editingId ? "Assessment updated successfully" : "Assessment created successfully"
        })
        handleCloseDialog()
        fetchAssessments()
      } else {
        throw new Error(result.message)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save assessment",
        variant: "destructive"
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleOpenDeleteDialog = (id: string | number) => {
    setDeletingId(id)
    setIsDeleteDialogOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (!deletingId) return

    try {
      const response = await fetch(`/api/mao/${String(deletingId)}`, { method: 'DELETE' })
      const result = await response.json()

      if (result.success) {
        toast({
          title: "Success",
          description: "Assessment deleted successfully"
        })
        fetchAssessments()
      } else {
        throw new Error(result.message)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete assessment",
        variant: "destructive"
      })
    } finally {
      setIsDeleteDialogOpen(false)
      setDeletingId(null)
    }
  }

  const handleView = (assessment: PropertyAssessment) => {
    setViewingAssessment(assessment)
    setIsViewDialogOpen(true)
  }

  const handleOpenStatusDialog = (assessment: PropertyAssessment) => {
    setUpdatingStatus(assessment)
    setNewStatus(assessment.status)
    setIsStatusDialogOpen(true)
  }

  const handleUpdateStatus = async () => {
    if (!updatingStatus || !newStatus) return

    try {
      const response = await fetch(`/api/mao/${String(updatingStatus.id)}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "Success",
          description: "Assessment status updated successfully"
        })
        fetchAssessments()
      } else {
        throw new Error(result.message)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update status",
        variant: "destructive"
      })
    } finally {
      setIsStatusDialogOpen(false)
      setUpdatingStatus(null)
      setNewStatus("")
    }
  }

  const columns: ColumnDef<PropertyAssessment>[] = [
    {
      accessorKey: "property_id",
      header: "Property ID",
    },
    {
      accessorKey: "tax_declaration_no",
      header: "Tax Dec. No.",
    },
    {
      accessorKey: "owner_name",
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            Owner Name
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
      accessorKey: "property_type",
      header: "Property Type",
    },
    {
      accessorKey: "land_area",
      header: "Land Area (sqm)",
    },
    {
      accessorKey: "market_value",
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            Market Value
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
    },
    {
      accessorKey: "assessed_value",
      header: ({ column }) => {
        return (
          <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            Assessed Value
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
        const variant = 
          status === "Approved" ? "default" : 
          status === "Pending" ? "outline" : 
          status === "Under Review" ? "secondary" : "destructive"
        return (
          <button 
            onClick={() => handleOpenStatusDialog(row.original)}
            className="cursor-pointer"
          >
            <Badge variant={variant}>
              {status}
            </Badge>
          </button>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        return (
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => handleView(row.original)}>
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handleOpenDialog(row.original)}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => handleOpenDeleteDialog(row.original.id)}>
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </div>
        )
      },
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Property Assessments</h1>
          <p className="text-muted-foreground">Municipal Assessor's Office - Property Valuation and Assessment Management</p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <FileText className="mr-2 h-4 w-4" />
          New Assessment
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "..." : stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{loading ? "..." : stats.approved}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{loading ? "..." : stats.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Market Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? "..." : `₱${(stats.totalMarketValue / 1000000).toFixed(1)}M`}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Assessed Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? "..." : `₱${(stats.totalAssessedValue / 1000000).toFixed(1)}M`}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Property Assessment Records</CardTitle>
          <CardDescription>
            Manage real property assessments, tax declarations, and valuations
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-8">Loading assessments...</div>
          ) : (
            <DataTable 
              columns={columns} 
              data={assessments} 
              searchKey="owner_name" 
              searchPlaceholder="Search by owner name..." 
            />
          )}
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Assessment" : "New Assessment"}</DialogTitle>
            <DialogDescription>
              {editingId ? "Update property assessment details" : "Create a new property assessment record"}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="owner_name">Owner Name *</Label>
                <Input
                  id="owner_name"
                  value={formData.owner_name}
                  onChange={(e) => handleInputChange("owner_name", e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="property_type">Property Type *</Label>
                <Select value={formData.property_type} onValueChange={(value) => handleInputChange("property_type", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Residential">Residential</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Industrial">Industrial</SelectItem>
                    <SelectItem value="Agricultural">Agricultural</SelectItem>
                    <SelectItem value="Special">Special</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Textarea
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="land_area">Land Area (sqm) *</Label>
                <Input
                  id="land_area"
                  type="number"
                  step="0.01"
                  value={formData.land_area}
                  onChange={(e) => handleInputChange("land_area", e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="market_value">Market Value (₱) *</Label>
                <Input
                  id="market_value"
                  type="number"
                  step="0.01"
                  value={formData.market_value}
                  onChange={(e) => handleInputChange("market_value", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assessment_level">Assessment Level *</Label>
                <Select value={formData.assessment_level} onValueChange={(value) => handleInputChange("assessment_level", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="20%">20% (Residential)</SelectItem>
                    <SelectItem value="30%">30% (Agricultural)</SelectItem>
                    <SelectItem value="50%">50% (Commercial/Industrial)</SelectItem>
                    <SelectItem value="75%">75% (Special)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="assessment_year">Assessment Year *</Label>
                <Input
                  id="assessment_year"
                  type="number"
                  value={formData.assessment_year}
                  onChange={(e) => handleInputChange("assessment_year", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                value={formData.remarks}
                onChange={(e) => handleInputChange("remarks", e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCloseDialog}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Saving..." : editingId ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Assessment Details</DialogTitle>
            <DialogDescription>Property assessment information</DialogDescription>
          </DialogHeader>
          
          {viewingAssessment && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Property ID</Label>
                  <p className="font-medium">{viewingAssessment.property_id}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Tax Declaration No.</Label>
                  <p className="font-medium">{viewingAssessment.tax_declaration_no}</p>
                </div>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Owner Name</Label>
                <p className="font-medium">{viewingAssessment.owner_name}</p>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Location</Label>
                <p className="font-medium">{viewingAssessment.location}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Property Type</Label>
                  <p className="font-medium">{viewingAssessment.property_type}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Land Area</Label>
                  <p className="font-medium">{viewingAssessment.land_area} sqm</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Market Value</Label>
                  <p className="font-medium text-lg">{viewingAssessment.market_value}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Assessed Value</Label>
                  <p className="font-medium text-lg">{viewingAssessment.assessed_value}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Assessment Level</Label>
                  <p className="font-medium">{viewingAssessment.assessment_level}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Assessment Year</Label>
                  <p className="font-medium">{viewingAssessment.assessment_year}</p>
                </div>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Status</Label>
                <div className="mt-1">
                  <Badge variant={
                    viewingAssessment.status === "Approved" ? "default" : 
                    viewingAssessment.status === "Pending" ? "outline" : 
                    viewingAssessment.status === "Under Review" ? "secondary" : "destructive"
                  }>
                    {viewingAssessment.status}
                  </Badge>
                </div>
              </div>
              
              {viewingAssessment.remarks && (
                <div>
                  <Label className="text-muted-foreground">Remarks</Label>
                  <p className="font-medium">{viewingAssessment.remarks}</p>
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
              This will permanently delete this property assessment record. This action cannot be undone.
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
            <DialogTitle>Update Assessment Status</DialogTitle>
            <DialogDescription>
              Change the status of this property assessment
            </DialogDescription>
          </DialogHeader>
          
          {updatingStatus && (
            <div className="space-y-4">
              <div>
                <Label className="text-muted-foreground">Property ID</Label>
                <p className="font-medium">{updatingStatus.property_id}</p>
              </div>
              
              <div>
                <Label className="text-muted-foreground">Owner Name</Label>
                <p className="font-medium">{updatingStatus.owner_name}</p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="status">New Status *</Label>
                <Select value={newStatus} onValueChange={setNewStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Under Review">Under Review</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="For Revision">For Revision</SelectItem>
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