"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building, FileText, TrendingUp, Users, Loader2 } from "lucide-react"
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface DashboardStats {
  activeProjects: number
  plansApproved: number
  budgetAllocated: number
  stakeholders: number
  projectsByStatus: Array<{ name: string; value: number }>
  budgetTrend: Array<{ month: string; allocated: number; spent: number }>
  projectsByType: Array<{ type: string; count: number }>
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export default function MPDODashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/mpdo/dashboard")
      
      if (!response.ok) {
        throw new Error("Failed to fetch dashboard data")
      }

      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      // Set default data if API fails
      setStats({
        activeProjects: 0,
        plansApproved: 0,
        budgetAllocated: 0,
        stakeholders: 0,
        projectsByStatus: [],
        budgetTrend: [],
        projectsByType: [],
      })
    } finally {
      setIsLoading(false)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-muted-foreground">Failed to load dashboard data</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 w-full">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">MPDO Dashboard</h1>
        <p className="text-sm text-muted-foreground">Municipal Planning and Development Office</p>
      </div>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Active Programs</CardTitle>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="flex items-center justify-between">
              <div className="text-xl md:text-2xl font-bold">{stats.activeProjects}</div>
              <Building className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Development programs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Completed Programs</CardTitle>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="flex items-center justify-between">
              <div className="text-xl md:text-2xl font-bold">{stats.plansApproved}</div>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">This quarter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Budget Allocated</CardTitle>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="flex items-center justify-between">
              <div className="text-xl md:text-2xl font-bold">{formatCurrency(stats.budgetAllocated)}</div>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Total budget</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Stakeholders</CardTitle>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="flex items-center justify-between">
              <div className="text-xl md:text-2xl font-bold">{stats.stakeholders}</div>
              <Users className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">Engaged partners</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Programs by Status</CardTitle>
            <CardDescription className="text-xs">Distribution of program statuses</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-2">
            {stats.projectsByStatus.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={stats.projectsByStatus}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {stats.projectsByStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[200px] text-sm text-muted-foreground">
                No data available
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Programs Overview</CardTitle>
            <CardDescription className="text-xs">Distribution of programs by status</CardDescription>
          </CardHeader>
          <CardContent className="p-2">
            {stats.projectsByType.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={stats.projectsByType}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" style={{ fontSize: '12px' }} />
                  <YAxis allowDecimals={false} style={{ fontSize: '12px' }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="count" fill="#8884d8" name="Programs" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[200px] text-sm text-muted-foreground">
                No data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Budget Trend</CardTitle>
          <CardDescription className="text-xs">Allocated vs Spent budget over time</CardDescription>
        </CardHeader>
        <CardContent className="p-2">
          {stats.budgetTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={stats.budgetTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" style={{ fontSize: '12px' }} />
                <YAxis tickFormatter={(value) => `₱${(value / 1000000).toFixed(0)}M`} style={{ fontSize: '12px' }} />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line 
                  type="monotone" 
                  dataKey="allocated" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  name="Allocated"
                />
                <Line 
                  type="monotone" 
                  dataKey="spent" 
                  stroke="#82ca9d" 
                  strokeWidth={2}
                  name="Spent"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[200px] text-sm text-muted-foreground">
              No data available
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}