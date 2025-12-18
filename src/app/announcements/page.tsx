import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { ArrowLeft } from "lucide-react"

export default function AnnouncementsPage() {
  const announcements = [
    { 
      id: 1, 
      title: "Office Hours Changed", 
      date: "2025-01-14", 
      type: "Update",
      excerpt: "Effective immediately, municipal office hours will be adjusted to 8:00 AM - 5:00 PM on weekdays.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop"
    },
    { 
      id: 2, 
      title: "Holiday Schedule Notice", 
      date: "2025-01-12", 
      type: "Notice",
      excerpt: "Municipal offices will be closed on January 20-21 for the annual town fiesta celebration.",
      image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop"
    },
    { 
      id: 3, 
      title: "System Maintenance", 
      date: "2025-01-10", 
      type: "Technical",
      excerpt: "Online services will be temporarily unavailable on January 15 from 2:00 AM to 6:00 AM for system upgrades.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop"
    },
    { 
      id: 4, 
      title: "Community Health Program", 
      date: "2025-01-08", 
      type: "Health",
      excerpt: "Free health check-ups and vaccinations available at the Municipal Health Office every Friday.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop"
    },
    { 
      id: 5, 
      title: "New Business Permit Requirements", 
      date: "2025-01-05", 
      type: "Policy",
      excerpt: "Updated requirements for business permit renewal now available. Please visit the Business Permits office.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop"
    },
    { 
      id: 6, 
      title: "Road Closure Advisory", 
      date: "2025-01-03", 
      type: "Alert",
      excerpt: "Main road near town plaza will be closed January 18-20 for infrastructure improvements.",
      image: "https://images.unsplash.com/photo-1502101872923-d48509bff386?w=600&h=400&fit=crop"
    },
  ]

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      "Update": "bg-blue-500/20 text-blue-200 border-blue-400/30",
      "Notice": "bg-cyan-500/20 text-cyan-200 border-cyan-400/30",
      "Technical": "bg-purple-500/20 text-purple-200 border-purple-400/30",
      "Health": "bg-green-500/20 text-green-200 border-green-400/30",
      "Policy": "bg-yellow-500/20 text-yellow-200 border-yellow-400/30",
      "Alert": "bg-red-500/20 text-red-200 border-red-400/30",
    }
    return colors[type] || "bg-cyan-500/20 text-cyan-200 border-cyan-400/30"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop"
              alt="Announcements"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-slate-900"></div>
          </div>

          <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
            <Button 
              asChild 
              variant="ghost" 
              className="absolute top-0 left-4 md:left-6 text-white hover:bg-white/20 mb-6"
            >
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </Button>

            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/30 mt-12">
              <span className="text-cyan-200 text-sm font-medium">Official Updates</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Announcements
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100 max-w-2xl mx-auto">
              Important announcements from Pola Municipality
            </p>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </section>

        {/* Announcements Grid Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Latest Updates
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {announcements.map((item) => (
                  <div key={item.id} className="group relative h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                    <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden hover:bg-white/15 transition-all cursor-pointer hover:-translate-y-2 p-0 h-full flex flex-col">
                      <div className="relative h-48 overflow-hidden flex-shrink-0">
                        <img 
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute top-4 left-4">
                          <span className={`px-3 py-1 rounded-full backdrop-blur-sm border text-xs font-medium ${getTypeColor(item.type)}`}>
                            {item.type}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <p className="text-cyan-100/70 text-sm mb-2">
                          {new Date(item.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                        <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className="text-cyan-100 flex-grow mb-4">{item.excerpt}</p>
                        <Button variant="link" className="text-cyan-300 hover:text-cyan-200 p-0 h-auto font-semibold">
                          Read More →
                        </Button>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              <div className="mt-12 text-center">
                <Button size="lg" className="bg-white/10 backdrop-blur-sm text-white font-bold border-2 border-white/30 hover:bg-white/20">
                  View All Announcements
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Notification Signup Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop"
              alt="Notifications"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Stay Informed
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                <p className="text-xl text-cyan-100 mb-8">
                  Get instant notifications about important announcements
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-grow px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                  <Button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0 px-8 rounded-full">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}