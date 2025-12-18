// Sample data for each department - this would come from admin in production
export const departmentData = {
  hrm: {
    name: "Human Resource Management",
    description: "Manages human resources and personnel administration",
    announcements: [
      {
        id: 1,
        title: "Now Hiring: Administrative Staff",
        content:
          "We are hiring 5 administrative staff members for our department. Interested candidates should submit their resume and cover letter.",
        date: "2025-01-15",
        type: "Job Opening",
        featured: true,
      },
      {
        id: 2,
        title: "Technical Specialist Position Open",
        content: "Seeking experienced technical specialist. Must have 3+ years of experience in municipal systems.",
        date: "2025-01-10",
        type: "Job Opening",
        featured: true,
      },
      {
        id: 3,
        title: "Employee Wellness Program Update",
        content:
          "Reminder: Annual health check-ups are scheduled for next month. Please coordinate with your immediate supervisors.",
        date: "2025-01-05",
        type: "Announcement",
      },
    ],
    documents: [
      { id: 1, title: "Employee Handbook 2025", file: "handbook.pdf", date: "2025-01-01" },
      { id: 2, title: "Leave Policy Guidelines", file: "leave-policy.pdf", date: "2024-12-15" },
    ],
    staff: [
      { id: 1, name: "Maria Santos", position: "HRM Director", email: "maria.santos@pola.gov.ph" },
      { id: 2, name: "Juan Dela Cruz", position: "HR Specialist", email: "juan.delacruz@pola.gov.ph" },
      { id: 3, name: "Rosa Garcia", position: "Recruitment Officer", email: "rosa.garcia@pola.gov.ph" },
    ],
  },
  mho: {
    name: "Municipal Health Office",
    description: "Provides healthcare services and health programs for the community",
    announcements: [
      {
        id: 1,
        title: "Free Health Screening Campaign",
        content: "Join our free health screening this month at the municipal health center. Open to all residents.",
        date: "2025-01-16",
        type: "Campaign",
        featured: true,
      },
      {
        id: 2,
        title: "COVID-19 Vaccination Drive Extended",
        content: "Due to high demand, the vaccination drive has been extended for another week.",
        date: "2025-01-14",
        type: "Update",
      },
    ],
    documents: [{ id: 1, title: "Health Services Directory", file: "health-directory.pdf", date: "2025-01-01" }],
    staff: [{ id: 1, name: "Dr. Pedro Reyes", position: "MHO Director", email: "pedro.reyes@pola.gov.ph" }],
  },
  mago: {
    name: "Municipal Agriculture & Guerrilla Office",
    description: "Oversees agricultural development and guerrilla operations",
    announcements: [
      {
        id: 1,
        title: "Agricultural Training Program 2025",
        content: "Farmers are invited to attend free training on sustainable farming practices.",
        date: "2025-01-15",
        type: "Training",
        featured: true,
      },
    ],
    documents: [],
    staff: [],
  },
  mao: {
    name: "Municipal Agriculture Office",
    description: "Supports agricultural initiatives and farming communities",
    announcements: [
      {
        id: 1,
        title: "Agricultural Loan Assistance Available",
        content: "Farmers can now apply for agricultural loans with low interest rates.",
        date: "2025-01-12",
        type: "Service",
        featured: true,
      },
    ],
    documents: [],
    staff: [],
  },
  accounting: {
    name: "Accounting Department",
    description: "Manages financial records and budget administration",
    announcements: [
      {
        id: 1,
        title: "Budget Allocation 2025 Released",
        content: "The municipal budget for 2025 has been approved and released to all departments.",
        date: "2025-01-10",
        type: "Notice",
        featured: true,
      },
    ],
    documents: [],
    staff: [],
  },
  mpdo: {
    name: "Municipal Planning & Development Office",
    description: "Coordinates municipal planning and development projects",
    announcements: [],
    documents: [],
    staff: [],
  },
  omd: {
    name: "Operations Management Division",
    description: "Oversees operational management and processes",
    announcements: [],
    documents: [],
    staff: [],
  },
  rrm: {
    name: "Records & Registry Management",
    description: "Maintains records and document management systems",
    announcements: [],
    documents: [],
    staff: [],
  },
  os: {
    name: "Office of the Secretary",
    description: "Provides secretariat and administrative support",
    announcements: [],
    documents: [],
    staff: [],
  },
  bmb: {
    name: "Building Management Bureau",
    description: "Manages municipal buildings and facilities",
    announcements: [],
    documents: [],
    staff: [],
  },
  omt: {
    name: "Office Management & Training",
    description: "Provides office management and staff training",
    announcements: [],
    documents: [],
    staff: [],
  },
  omo: {
    name: "Office Management Operations",
    description: "Handles office management operations",
    announcements: [],
    documents: [],
    staff: [],
  },
  tourism: {
    name: "Tourism Office",
    description: "Promotes tourism and manages tourist services",
    announcements: [
      {
        id: 1,
        title: "Pola Beach Tourism Development Plan 2025",
        content: "New tourism initiatives and beach development projects are underway.",
        date: "2025-01-13",
        type: "Project",
        featured: true,
      },
    ],
    documents: [],
    staff: [],
  },
  mswdo: {
    name: "Municipal Social Welfare & Development Office",
    description: "Provides social welfare and community development services",
    announcements: [
      {
        id: 1,
        title: "Social Assistance Program Registration",
        content: "Registration for the 2025 social assistance program is now open.",
        date: "2025-01-14",
        type: "Service",
        featured: true,
      },
    ],
    documents: [],
    staff: [],
  },
}

export function getDepartmentData(deptSlug: string) {
  const deptKey = deptSlug.toLowerCase()
  return departmentData[deptKey as keyof typeof departmentData] || null
}
