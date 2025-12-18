"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/use-toast"
import { Loader2, User, Calendar, Bell, Shield, Building2, Mail, Eye, EyeOff } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface UserSettings {
  id: string
  name: string
  email: string
  department: string
  department_head?: string
  contact_email?: string
  fiscal_year_start?: string
  fiscal_year_end?: string
  email_notifications: boolean
  transaction_alerts: boolean
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSavingProfile, setIsSavingProfile] = useState(false)
  const [isSavingFiscal, setIsSavingFiscal] = useState(false)
  const [isSavingNotifications, setIsSavingNotifications] = useState(false)
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const { toast } = useToast()

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    new_password: "",
    new_password_confirmation: "",
  })
  
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: "",
    department_head: "",
    contact_email: "",
  })

  // Fiscal year form state
  const [fiscalForm, setFiscalForm] = useState({
    fiscal_year_start: "",
    fiscal_year_end: "",
  })

  // Notification state
  const [notificationSettings, setNotificationSettings] = useState({
    email_notifications: false,
    transaction_alerts: false,
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/settings")
      
      if (!response.ok) {
        throw new Error("Failed to fetch settings")
      }

      const data = await response.json()
      setSettings(data)
      
      // Initialize form states
      setProfileForm({
        name: data.name || "",
        department_head: data.department_head || "",
        contact_email: data.contact_email || "",
      })
      
      setFiscalForm({
        fiscal_year_start: data.fiscal_year_start || "",
        fiscal_year_end: data.fiscal_year_end || "",
      })
      
      setNotificationSettings({
        email_notifications: data.email_notifications || false,
        transaction_alerts: data.transaction_alerts || false,
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load settings",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveProfile = async () => {
    try {
      setIsSavingProfile(true)

      const response = await fetch("/api/settings/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profileForm),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to save profile")
      }

      const data = await response.json()
      setSettings(data)

      toast({
        title: "Success",
        description: "Profile updated successfully",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save profile",
      })
    } finally {
      setIsSavingProfile(false)
    }
  }

  const handleSaveFiscalYear = async () => {
    try {
      setIsSavingFiscal(true)

      const response = await fetch("/api/settings/fiscal-year", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fiscalForm),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to save fiscal year")
      }

      const data = await response.json()
      setSettings(data)

      toast({
        title: "Success",
        description: "Fiscal year updated successfully",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save fiscal year",
      })
    } finally {
      setIsSavingFiscal(false)
    }
  }

  const handleNotificationToggle = async (key: keyof typeof notificationSettings) => {
    try {
      setIsSavingNotifications(true)
      
      const newValue = !notificationSettings[key]
      
      const response = await fetch("/api/settings/notifications", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          [key]: newValue,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to update notification settings")
      }

      setNotificationSettings(prev => ({
        ...prev,
        [key]: newValue,
      }))

      toast({
        title: "Success",
        description: "Notification settings updated",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update notification settings",
      })
    } finally {
      setIsSavingNotifications(false)
    }
  }

const handleChangePassword = async () => {
  // Validation
  if (!passwordForm.current_password || !passwordForm.new_password || !passwordForm.new_password_confirmation) {
    toast({
      variant: "destructive",
      title: "Error",
      description: "All fields are required",
    })
    return
  }

  if (passwordForm.new_password.length < 8) {
    toast({
      variant: "destructive",
      title: "Error",
      description: "New password must be at least 8 characters",
    })
    return
  }

  if (passwordForm.new_password !== passwordForm.new_password_confirmation) {
    toast({
      variant: "destructive",
      title: "Error",
      description: "New passwords do not match",
    })
    return
  }

  try {
    setIsChangingPassword(true)

    // Get token from localStorage or wherever you store it
    const token = localStorage.getItem('auth_token')

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/settings/change-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
        "Accept": "application/json",
      },
      body: JSON.stringify(passwordForm),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || "Failed to change password")
    }

    toast({
      title: "Success",
      description: "Password changed successfully",
    })

    // Reset form and close dialog
    setPasswordForm({
      current_password: "",
      new_password: "",
      new_password_confirmation: "",
    })
    setIsPasswordDialogOpen(false)
  } catch (error) {
    toast({
      variant: "destructive",
      title: "Error",
      description: error instanceof Error ? error.message : "Failed to change password",
    })
  } finally {
    setIsChangingPassword(false)
  }
}

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your account and preferences</p>
        </div>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
          <TabsTrigger value="profile" className="gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="fiscal" className="gap-2">
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Fiscal Year</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="account" className="gap-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Account</span>
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal and department details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Your Name
                  </Label>
                  <Input 
                    id="name" 
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="h-11"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="dept-name" className="text-sm font-medium flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Department
                  </Label>
                  <Input 
                    id="dept-name" 
                    value={settings?.department || ""} 
                    disabled
                    className="h-11 bg-muted/50 cursor-not-allowed"
                  />
                </div>
              </div>

              <Separator />

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="dept-head" className="text-sm font-medium flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Department Head
                  </Label>
                  <Input 
                    id="dept-head" 
                    value={profileForm.department_head}
                    onChange={(e) => setProfileForm({ ...profileForm, department_head: e.target.value })}
                    placeholder="e.g., John Doe"
                    className="h-11"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contact" className="text-sm font-medium flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Contact Email
                  </Label>
                  <Input 
                    id="contact" 
                    type="email" 
                    value={profileForm.contact_email}
                    onChange={(e) => setProfileForm({ ...profileForm, contact_email: e.target.value })}
                    placeholder={`${settings?.department.toLowerCase()}@example.com`}
                    className="h-11"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button 
                  onClick={handleSaveProfile}
                  disabled={isSavingProfile}
                  size="lg"
                  className="min-w-[140px]"
                >
                  {isSavingProfile && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fiscal Year Tab */}
        <TabsContent value="fiscal" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fiscal Year Settings</CardTitle>
              <CardDescription>Configure your fiscal year period for reporting</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fiscal-start" className="text-sm font-medium">
                    Fiscal Year Start
                  </Label>
                  <Input 
                    id="fiscal-start" 
                    type="date" 
                    value={fiscalForm.fiscal_year_start}
                    onChange={(e) => setFiscalForm({ ...fiscalForm, fiscal_year_start: e.target.value })}
                    className="h-11"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="fiscal-end" className="text-sm font-medium">
                    Fiscal Year End
                  </Label>
                  <Input 
                    id="fiscal-end" 
                    type="date" 
                    value={fiscalForm.fiscal_year_end}
                    onChange={(e) => setFiscalForm({ ...fiscalForm, fiscal_year_end: e.target.value })}
                    className="h-11"
                  />
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> The fiscal year settings will be used for generating reports and analytics. Make sure to set the correct dates for your organization's fiscal period.
                </p>
              </div>

              <div className="flex justify-end pt-4">
                <Button 
                  onClick={handleSaveFiscalYear}
                  disabled={isSavingFiscal}
                  size="lg"
                  className="min-w-[140px]"
                >
                  {isSavingFiscal && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Update Fiscal Year
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Manage how you receive updates and alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <p className="font-medium">Email Notifications</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Receive email updates for important events and changes
                    </p>
                  </div>
                  <Switch 
                    checked={notificationSettings.email_notifications}
                    onCheckedChange={() => handleNotificationToggle('email_notifications')}
                    disabled={isSavingNotifications}
                  />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-muted-foreground" />
                      <p className="font-medium">Transaction Alerts</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Get notified about new documents and program updates
                    </p>
                  </div>
                  <Switch 
                    checked={notificationSettings.transaction_alerts}
                    onCheckedChange={() => handleNotificationToggle('transaction_alerts')}
                    disabled={isSavingNotifications}
                  />
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Tip:</strong> Enable notifications to stay updated on important changes and activities in your department.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Account Tab */}
        <TabsContent value="account" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Your account details and credentials</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Email Address</Label>
                  <Input 
                    value={settings?.email || ""} 
                    disabled 
                    className="h-11 bg-muted/50 cursor-not-allowed" 
                  />
                  <p className="text-xs text-muted-foreground">
                    Contact your administrator to change your email address
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-sm font-medium">User ID</Label>
                  <Input 
                    value={settings?.id || ""} 
                    disabled 
                    className="h-11 bg-muted/50 cursor-not-allowed font-mono" 
                  />
                  <p className="text-xs text-muted-foreground">
                    Your unique system identifier
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Security</h3>
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Password</p>
                      <p className="text-sm text-muted-foreground">Manage your account password</p>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsPasswordDialogOpen(true)}
                    >
                      Change Password
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <Button variant="outline">Enable</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Change Password Dialog */}
      <Dialog open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Enter your current password and choose a new password. Your new password must be at least 8 characters long.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Current Password</Label>
              <div className="relative">
                <Input 
                  id="current-password"
                  type={showPasswords.current ? "text" : "password"}
                  value={passwordForm.current_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                  placeholder="Enter your current password"
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                  onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                >
                  {showPasswords.current ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <div className="relative">
                <Input 
                  id="new-password"
                  type={showPasswords.new ? "text" : "password"}
                  value={passwordForm.new_password}
                  onChange={(e) => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                  placeholder="Enter your new password"
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                  onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                >
                  {showPasswords.new ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Must be at least 8 characters long
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <div className="relative">
                <Input 
                  id="confirm-password"
                  type={showPasswords.confirm ? "text" : "password"}
                  value={passwordForm.new_password_confirmation}
                  onChange={(e) => setPasswordForm({ ...passwordForm, new_password_confirmation: e.target.value })}
                  placeholder="Confirm your new password"
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                  onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                >
                  {showPasswords.confirm ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsPasswordDialogOpen(false)
                setPasswordForm({
                  current_password: "",
                  new_password: "",
                  new_password_confirmation: "",
                })
              }}
              disabled={isChangingPassword}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleChangePassword}
              disabled={isChangingPassword}
            >
              {isChangingPassword && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Change Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}