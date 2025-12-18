export const ADMIN_USERS = {
  mswdo: {
    email: "admin@mswdo.pola.gov.ph",
    password: "mswdo@2025",
    department: "MSWDO",
    fullName: "MSWDO Administrator",
  },
  mho: {
    email: "admin@mho.pola.gov.ph",
    password: "mho@2025",
    department: "MHO",
    fullName: "MHO Administrator",
  },
  mago: {
    email: "admin@mago.pola.gov.ph",
    password: "mago@2025",
    department: "MAGO",
    fullName: "MAGO Administrator",
  },
  mao: {
    email: "admin@mao.pola.gov.ph",
    password: "mao@2025",
    department: "MAO",
    fullName: "MAO Administrator",
  },
  accounting: {
    email: "admin@accounting.pola.gov.ph",
    password: "accounting@2025",
    department: "Accounting",
    fullName: "Accounting Administrator",
  },
  mpdo: {
    email: "admin@mpdo.pola.gov.ph",
    password: "mpdo@2025",
    department: "MPDO",
    fullName: "MPDO Administrator",
  },
  hrm: {
    email: "admin@hrm.pola.gov.ph",
    password: "hrm@2025",
    department: "HRM",
    fullName: "HRM Administrator",
  },
  omd: {
    email: "admin@omd.pola.gov.ph",
    password: "omd@2025",
    department: "OMD",
    fullName: "OMD Administrator",
  },
  rrm: {
    email: "admin@rrm.pola.gov.ph",
    password: "rrm@2025",
    department: "RRM",
    fullName: "RRM Administrator",
  },
  os: {
    email: "admin@os.pola.gov.ph",
    password: "os@2025",
    department: "OS",
    fullName: "Office Secretary Administrator",
  },
  bmb: {
    email: "admin@bmb.pola.gov.ph",
    password: "bmb@2025",
    department: "BMB",
    fullName: "BMB Administrator",
  },
  omt: {
    email: "admin@omt.pola.gov.ph",
    password: "omt@2025",
    department: "OMT",
    fullName: "OMT Administrator",
  },
  omo: {
    email: "admin@omo.pola.gov.ph",
    password: "omo@2025",
    department: "OMO",
    fullName: "OMO Administrator",
  },
  tourism: {
    email: "admin@tourism.pola.gov.ph",
    password: "tourism@2025",
    department: "Tourism",
    fullName: "Tourism Administrator",
  },
} as const

export type DepartmentKey = keyof typeof ADMIN_USERS

export function validateLogin(email: string, password: string) {
  const user = Object.values(ADMIN_USERS).find((u) => u.email === email && u.password === password)
  return user ? { success: true, user } : { success: false, user: null }
}

export function getDepartmentFromEmail(email: string) {
  const user = Object.values(ADMIN_USERS).find((u) => u.email === email)
  return user?.department || null
}
