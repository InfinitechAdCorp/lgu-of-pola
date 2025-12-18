import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { getDepartmentData } from "@/lib/department-data"
import { FileText, Users, Megaphone, ArrowLeft, Mail, Phone } from "lucide-react"

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const dept = getDepartmentData(slug)

  if (!dept) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md mx-auto px-4">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12">
              <h1 className="text-3xl font-bold text-white mb-4">Department Not Found</h1>
              <p className="text-cyan-100 mb-6">We couldn't find the department you're looking for.</p>
              <Button 
                asChild 
                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0"
              >
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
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
              alt={dept.name}
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-slate-900"></div>
          </div>

          <div className="relative z-10 container mx-auto px-4 md:px-6">
            <Button 
              asChild 
              variant="ghost" 
              className="text-white hover:bg-white/20 mb-6"
            >
              <Link href="/departments" className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Departments
              </Link>
            </Button>
            
            <div className="max-w-4xl">
              <div className="inline-block mb-4 px-4 py-2 rounded-full bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/30">
                <span className="text-cyan-200 text-sm font-medium">Department</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">{dept.name}</h1>
              <p className="text-xl md:text-2xl text-cyan-100">{dept.description}</p>
            </div>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </section>

        {/* Content Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {/* Main Content - Announcements */}
              <div className="md:col-span-2 space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-cyan-400/20 rounded-lg">
                      <Megaphone className="w-6 h-6 text-cyan-300" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Latest Updates</h2>
                  </div>

                  {dept.announcements.length > 0 ? (
                    <div className="space-y-4">
                      {dept.announcements.map((announcement) => (
                        <div key={announcement.id} className="group relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                          <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 p-6 hover:bg-white/15 transition-all">
                            <div className="flex items-start justify-between gap-4 mb-3">
                              <div>
                                <h3 className="text-xl font-bold text-white mb-1">{announcement.title}</h3>
                                <span className="inline-block px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-300/30 text-cyan-200 text-xs font-medium">
                                  {announcement.type}
                                </span>
                              </div>
                              {announcement.featured && (
                                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-semibold whitespace-nowrap">
                                  Featured
                                </span>
                              )}
                            </div>
                            <p className="text-white/90 mb-4 leading-relaxed">{announcement.content}</p>
                            <p className="text-sm text-cyan-100/70">
                              {new Date(announcement.date).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </p>
                          </Card>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-12 text-center">
                      <Megaphone className="w-12 h-12 text-cyan-300 mx-auto mb-4 opacity-50" />
                      <p className="text-cyan-100">No announcements at this time.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Documents */}
                {dept.documents.length > 0 && (
                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl transition-all"></div>
                    <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="p-2 bg-cyan-400/20 rounded-lg">
                          <FileText className="w-5 h-5 text-cyan-300" />
                        </div>
                        <h3 className="font-bold text-white">Documents</h3>
                      </div>
                      <div className="space-y-3">
                        {dept.documents.map((doc) => (
                          <div
                            key={doc.id}
                            className="p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors cursor-pointer border border-white/10 hover:border-cyan-400/30"
                          >
                            <p className="text-sm font-medium text-white">{doc.title}</p>
                            <p className="text-xs text-cyan-100/70">{doc.date}</p>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                )}

                {/* Staff */}
                {dept.staff.length > 0 && (
                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl transition-all"></div>
                    <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="p-2 bg-cyan-400/20 rounded-lg">
                          <Users className="w-5 h-5 text-cyan-300" />
                        </div>
                        <h3 className="font-bold text-white">Staff</h3>
                      </div>
                      <div className="space-y-4">
                        {dept.staff.map((person) => (
                          <div key={person.id} className="border-l-2 border-cyan-400 pl-3 py-1">
                            <p className="text-sm font-medium text-white">{person.name}</p>
                            <p className="text-xs text-cyan-300 font-medium">{person.position}</p>
                            <p className="text-xs text-cyan-100/70 flex items-center gap-1 mt-1">
                              <Mail className="w-3 h-3" />
                              {person.email}
                            </p>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                )}

                {/* Contact Card */}
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-600/30 rounded-2xl blur-xl transition-all"></div>
                  <Card className="relative bg-white/10 backdrop-blur-lg border border-white/20 p-6">
                    <h4 className="font-bold text-white mb-3 text-lg">Need Help?</h4>
                    <p className="text-sm text-cyan-100 mb-4">
                      Contact the department directly for more information or services.
                    </p>
                    <Button 
                      asChild 
                      className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0"
                    >
                      <Link href="/contact">Contact Information</Link>
                    </Button>
                  </Card>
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