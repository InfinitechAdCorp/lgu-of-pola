"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"
import AdminSidebar from "@/components/admin/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface AdminAuth {
  email: string
  department: string
  fullName: string
}

export default function SettingsPage() {
  const params = useParams()
  const router = useRouter()
  const [auth, setAuth] = useState<AdminAuth | null>(null)

  useEffect(() => {
    const authData = sessionStorage.getItem("auth")
    if (!authData) {
      router.push("/admin")
    } else {
      setAuth(JSON.parse(authData))
    }
  }, [router])

  if (!auth) return <div className="flex items-center justify-center min-h-screen">Loading...</div>

  const department = params.department as string
  const deptName = department.toUpperCase().replace(/-/g, " ")

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar department={deptName} userName={auth.fullName} />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
            <p className="text-muted-foreground">Manage department settings and preferences</p>
          </div>

          {/* Department Settings */}
          <Card className="border-primary/20 mb-6">
            <CardHeader>
              <CardTitle>Department Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="dept-name">Department Name</Label>
                <Input id="dept-name" defaultValue={deptName} className="bg-muted" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dept-email">Department Email</Label>
                <Input
                  id="dept-email"
                  type="email"
                  defaultValue={`admin@${deptName.toLowerCase().replace(/\s+/g, "")}.pola.gov.ph`}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dept-phone">Department Phone</Label>
                <Input id="dept-phone" type="tel" placeholder="+63 (XXX) XXX-XXXX" />
              </div>
              <Button className="bg-primary text-primary-foreground hover:opacity-90">Save Changes</Button>
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card className="border-primary/20 mb-6">
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-name">Administrator Name</Label>
                <Input id="admin-name" defaultValue={auth.fullName} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-email">Email Address</Label>
                <Input id="admin-email" type="email" defaultValue={auth.email} />
              </div>
              <Button className="bg-primary text-primary-foreground hover:opacity-90">Update Account</Button>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Change Password</Label>
                <Input id="password" type="password" placeholder="New password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-confirm">Confirm Password</Label>
                <Input id="password-confirm" type="password" placeholder="Confirm password" />
              </div>
              <Button className="bg-primary text-primary-foreground hover:opacity-90">Update Password</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
