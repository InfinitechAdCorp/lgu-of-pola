import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your department settings and preferences</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Department Information</CardTitle>
          <CardDescription>Update your accounting department details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dept-name">Department Name</Label>
            <Input id="dept-name" defaultValue="Accounting" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dept-head">Department Head</Label>
            <Input id="dept-head" placeholder="Enter department head name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact">Contact Email</Label>
            <Input id="contact" type="email" placeholder="accounting@example.com" />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Fiscal Year Settings</CardTitle>
          <CardDescription>Configure fiscal year and reporting periods</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fiscal-start">Fiscal Year Start</Label>
            <Input id="fiscal-start" type="date" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fiscal-end">Fiscal Year End</Label>
            <Input id="fiscal-end" type="date" />
          </div>
          <Button>Update Fiscal Year</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>Manage how you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive email updates for important events</p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Transaction Alerts</p>
              <p className="text-sm text-muted-foreground">Get notified about new transactions</p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
