"use client"
import Link from "next/link"
import type React from "react"

import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  Users,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  Briefcase,
  Heart,
  MapPin,
  Calendar,
  DollarSign,
  Zap,
  Cog,
  Archive,
  Mail,
  Building2,
  BookOpen,
  Eye,
} from "lucide-react"
import { useState } from "react"
import { DEPARTMENT_FEATURES } from "@/lib/department-features"

interface RoleBasedSidebarProps {
  department: string
  userName: string
  userRole: string
}

// Icon mapping
const iconMap: Record<string, React.ComponentType<any>> = {
  BarChart3,
  Briefcase,
  Users,
  FileText,
  Settings,
  Heart,
  MapPin,
  Calendar,
  DollarSign,
  Zap,
  Cog,
  Archive,
  Mail,
  Building2,
  BookOpen,
  Eye,
}

export default function RoleBasedSidebar({ department, userName, userRole }: RoleBasedSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/admin/login")
  }

  const deptKey = department.toLowerCase() as keyof typeof DEPARTMENT_FEATURES
  const allFeatures = DEPARTMENT_FEATURES[deptKey]?.features || []

  const features = allFeatures.filter((feature) => {
    // If no roles specified, feature is accessible to all
    if (!feature.roles || feature.roles.length === 0) {
      return true
    }
    // Check if user's role is in the allowed roles (case-insensitive comparison)
    return feature.roles.some((role) => role.toLowerCase() === userRole.toLowerCase())
  })

  const isActive = (href: string) => pathname === href

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="fixed top-4 left-4 z-50 md:hidden p-2 bg-primary text-primary-foreground rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-card border-r border-border transition-transform duration-300 z-40 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              {department.charAt(0).toUpperCase()}
            </div>
            <span className="font-bold text-foreground">{department}</span>
          </Link>

          {/* Department Info */}
          <div className="mb-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
            <p className="text-xs text-muted-foreground mb-1">Department</p>
            <p className="font-bold text-primary text-lg">{department}</p>
            <p className="text-xs text-foreground/70 mt-2">{userName}</p>
            <p className="text-xs text-muted-foreground mt-1">Role: {userRole}</p>
          </div>

          {/* Navigation */}
          <nav className="space-y-2 mb-8">
            {features.map((item) => {
              const Icon = iconMap[item.icon] || BarChart3
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    isActive(item.href) ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Divider */}
          <div className="border-t border-border my-4" />

          {/* Actions */}
          <div className="space-y-2">
            <Button
              asChild
              variant="outline"
              className="w-full justify-start bg-transparent"
              onClick={() => setIsOpen(false)}
            >
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Home
              </Link>
            </Button>
            <Button
              variant="destructive"
              className="w-full justify-start"
              onClick={() => {
                handleLogout()
                setIsOpen(false)
              }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      <div className="hidden md:block w-64 flex-shrink-0" />
    </>
  )
}
