export interface Feature {
  href: string
  label: string
  icon: string
  roles?: string[] // If empty or undefined, accessible by all roles
}

export interface DepartmentConfig {
  name: string
  features: Feature[]
}

export const DEPARTMENT_FEATURES: Record<string, DepartmentConfig> = {
  hrm: {
    name: "HRM",
    features: [
      {
        href: "/admin/dashboard/hrm",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/hrm/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/hrm/hiring",
        label: "Hiring",
        icon: "Briefcase",
        roles: ["Admin", "HR Manager"], // Only Admin and HR Manager can see hiring
      },
      {
        href: "/admin/dashboard/hrm/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/hrm/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  mho: {
    name: "MHO",
    features: [
      {
        href: "/admin/dashboard/mho",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/mho/campaigns",
        label: "Health Campaigns",
        icon: "Heart",
      },
      {
        href: "/admin/dashboard/mho/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/mho/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/mho/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  tourism: {
    name: "Tourism",
    features: [
      {
        href: "/admin/dashboard/tourism",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/tourism/attractions",
        label: "Attractions",
        icon: "MapPin",
      },
      {
        href: "/admin/dashboard/tourism/events",
        label: "Events",
        icon: "Calendar",
      },
      {
        href: "/admin/dashboard/tourism/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/tourism/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/tourism/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  accounting: {
    name: "Accounting",
    features: [
      {
        href: "/admin/dashboard/accounting",
        label: "Dashboard",
        icon: "BarChart3",
        roles: ["Admin", "Accountant", "Finance Manager"], // Added role filtering for accounting dashboard
      },
      {
        href: "/admin/dashboard/accounting/reports",
        label: "Reports",
        icon: "FileText",
        roles: ["Admin", "Accountant", "Finance Manager"], // Only accounting roles can see reports
      },
      {
        href: "/admin/dashboard/accounting/transactions",
        label: "Transactions",
        icon: "DollarSign",
        roles: ["Admin", "Accountant", "Finance Manager"], // Only accounting roles can see transactions
      },
      {
        href: "/admin/dashboard/accounting/staff",
        label: "Staff",
        icon: "Users",
        roles: ["Admin", "Accountant", "Finance Manager"], // Only accounting roles can see staff
      },
      {
        href: "/admin/dashboard/accounting/settings",
        label: "Settings",
        icon: "Settings",
        roles: ["Admin", "Accountant", "Finance Manager"], // Only accounting roles can see settings
      },
    ],
  },
  mpdo: {
    name: "MPDO",
    features: [
      {
        href: "/admin/dashboard/mpdo",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/mpdo/programs",
        label: "Programs",
        icon: "Zap",
      },
      {
        href: "/admin/dashboard/mpdo/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/mpdo/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/mpdo/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  mswdo: {
    name: "MSWDO",
    features: [
      {
        href: "/admin/dashboard/mswdo",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/mswdo/programs",
        label: "Programs",
        icon: "Zap",
      },
      {
        href: "/admin/dashboard/mswdo/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/mswdo/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/mswdo/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  mago: {
    name: "MAGO",
    features: [
      {
        href: "/admin/dashboard/mago",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/mago/programs",
        label: "Programs",
        icon: "Zap",
      },
      {
        href: "/admin/dashboard/mago/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/mago/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/mago/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  mao: {
    name: "MAO",
    features: [
      {
        href: "/admin/dashboard/mao",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/mao/programs",
        label: "Programs",
        icon: "Zap",
      },
      {
        href: "/admin/dashboard/mao/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/mao/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/mao/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  omd: {
    name: "OMD",
    features: [
      {
        href: "/admin/dashboard/omd",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/omd/operations",
        label: "Operations",
        icon: "Cog",
      },
      {
        href: "/admin/dashboard/omd/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/omd/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/omd/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  rrm: {
    name: "RRM",
    features: [
      {
        href: "/admin/dashboard/rrm",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/rrm/records",
        label: "Records",
        icon: "Archive",
      },
      {
        href: "/admin/dashboard/rrm/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/rrm/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/rrm/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  os: {
    name: "OS",
    features: [
      {
        href: "/admin/dashboard/os",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/os/correspondence",
        label: "Correspondence",
        icon: "Mail",
      },
      {
        href: "/admin/dashboard/os/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/os/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/os/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  bmb: {
    name: "BMB",
    features: [
      {
        href: "/admin/dashboard/bmb",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/bmb/buildings",
        label: "Buildings",
        icon: "Building2",
      },
      {
        href: "/admin/dashboard/bmb/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/bmb/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/bmb/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  omt: {
    name: "OMT",
    features: [
      {
        href: "/admin/dashboard/omt",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/omt/training",
        label: "Training",
        icon: "BookOpen",
      },
      {
        href: "/admin/dashboard/omt/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/omt/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/omt/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
  omo: {
    name: "OMO",
    features: [
      {
        href: "/admin/dashboard/omo",
        label: "Dashboard",
        icon: "BarChart3",
      },
      {
        href: "/admin/dashboard/omo/monitoring",
        label: "Monitoring",
        icon: "Eye",
      },
      {
        href: "/admin/dashboard/omo/staff",
        label: "Staff",
        icon: "Users",
      },
      {
        href: "/admin/dashboard/omo/documents",
        label: "Documents",
        icon: "FileText",
      },
      {
        href: "/admin/dashboard/omo/settings",
        label: "Settings",
        icon: "Settings",
      },
    ],
  },
}

// Job Postings Data Structure
export interface JobPosting {
  id: string
  title: string
  department: string
  description: string
  qualifications: string[]
  salary: string
  deadline: string
  createdAt: string
}

// Health Campaigns Data Structure
export interface HealthCampaign {
  id: string
  title: string
  description: string
  date: string
  location: string
  image: string
  createdAt: string
}
