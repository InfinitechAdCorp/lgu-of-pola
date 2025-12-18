"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import { useAuth } from "@/components/providers/auth-provider"
import { ApiError } from "@/lib/api-client"

const departmentRoles: Record<string, string[]> = {
  MSWDO: ["Admin", "MSWDO Officer", "Social Worker"],
  MHO: ["Admin", "Health Officer", "Medical Staff", "Nurse"],
  MAGO: ["Admin", "Agriculture Officer", "Agronomist"],
  MAO: ["Admin", "Assessor", "Tax Assessor"],
  Accounting: ["Admin", "Accountant", "Finance Manager"],
  MPDO: ["Admin", "Planner", "Development Officer"],
  HRM: ["Admin", "HR Manager", "HR Staff"],
  OMD: ["Admin", "Disaster Officer", "Emergency Responder"],
  RRM: ["Admin", "Records Officer", "Archivist"],
  OS: ["Admin", "Legislative Staff", "Secretary"],
  BMB: ["Admin", "Budget Officer"],
  OMT: ["Admin", "Building Inspector"],
  OMO: ["Admin", "Treasurer", "Collection Officer"],
  Tourism: ["Admin", "Tourism Officer", "Events Coordinator"],
}

const departments = Object.keys(departmentRoles)

export default function AdminRegisterPage() {
  const router = useRouter()
  const { register } = useAuth()
  const { toast } = useToast()
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")
  const [department, setDepartment] = useState("")
  const [role, setRole] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleDepartmentChange = (value: string) => {
    setDepartment(value)
    setRole("") // Reset role when department changes
  }

  const handleSubmit = async () => {
    setError("")

    if (password !== passwordConfirmation) {
      setError("Passwords do not match")
      toast({
        variant: "destructive",
        title: "Error",
        description: "Passwords do not match",
      })
      return
    }

    if (!department) {
      setError("Please select a department")
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select a department",
      })
      return
    }

    if (!role) {
      setError("Please select a role")
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select a role",
      })
      return
    }

    setIsLoading(true)

    try {
      await register(fullName, email, password, passwordConfirmation, department, role)
      
      toast({
        title: "Registration successful!",
        description: "Your account has been created. Please login to continue.",
      })
      
      // Redirect to login page after successful registration
      router.push("/admin/login")
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
        toast({
          variant: "destructive",
          title: "Registration failed",
          description: err.message,
        })
      } else {
        setError("An unexpected error occurred")
        toast({
          variant: "destructive",
          title: "Registration failed",
          description: "An unexpected error occurred",
        })
      }
    } finally {
      setIsLoading(false)
    }
  }

  const availableRoles: string[] = department ? departmentRoles[department] || [] : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-2xl">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
                P
              </div>
            </div>
            <CardTitle className="text-center text-2xl">Create Account</CardTitle>
            <CardDescription className="text-center">Register for Pola LGU Admin Portal</CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              {error && (
                <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-2 rounded-md text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Juan Dela Cruz"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@department.pola.gov.ph"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select value={department} onValueChange={handleDepartmentChange} disabled={isLoading}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select 
                  value={role} 
                  onValueChange={setRole} 
                  disabled={isLoading || !department}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={department ? "Select role" : "Select department first"} />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRoles.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="passwordConfirmation">Confirm Password</Label>
                <Input
                  id="passwordConfirmation"
                  type="password"
                  placeholder="••••••••"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <Button onClick={handleSubmit} className="w-full" disabled={isLoading} size="lg">
                {isLoading ? "Creating account..." : "Register"}
              </Button>
            </div>

            <div className="mt-6 text-center">
              <Button asChild variant="link" size="sm">
                <Link href="/admin/login">Already have an account? Sign in</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}