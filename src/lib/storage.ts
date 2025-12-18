export const storage = {
  getJobs: () => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem("jobs_data")
    return data ? JSON.parse(data) : []
  },
  setJobs: (jobs: any[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("jobs_data", JSON.stringify(jobs))
  },
  getAnnouncements: () => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem("announcements_data")
    return data ? JSON.parse(data) : []
  },
  setAnnouncements: (announcements: any[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("announcements_data", JSON.stringify(announcements))
  },
}
