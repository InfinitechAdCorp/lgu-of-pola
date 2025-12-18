import Link from "next/link"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft } from "lucide-react"

const departments = [
  {
    name: "MSWDO",
    full: "Municipal Social Welfare & Development Office",
    description: "Provides social services and community development programs",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop",
    icon: "👥"
  },
  {
    name: "MHO",
    full: "Municipal Health Office",
    description: "Manages public health services and medical programs",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
    icon: "🏥"
  },
  {
    name: "MAGO",
    full: "Municipal Agriculture & Guerrilla Office",
    description: "Supports agricultural development and farm programs",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop",
    icon: "🌾"
  },
  {
    name: "MAO",
    full: "Municipal Agriculture Office",
    description: "Oversees agricultural initiatives and livestock programs",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop",
    icon: "🐄"
  },
  {
    name: "Accounting",
    full: "Accounting Department",
    description: "Manages financial records and accounting operations",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop",
    icon: "💰"
  },
  {
    name: "MPDO",
    full: "Municipal Planning & Development Office",
    description: "Plans municipal development and urban planning",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
    icon: "📊"
  },
  {
    name: "HRM",
    full: "Human Resource Management",
    description: "Manages human resources and personnel administration",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop",
    icon: "👔"
  },
  {
    name: "OMD",
    full: "Operations Management Division",
    description: "Oversees operational management and processes",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
    icon: "⚙️"
  },
  {
    name: "RRM",
    full: "Records & Registry Management",
    description: "Maintains records and document management systems",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?w=600&h=400&fit=crop",
    icon: "📁"
  },
  {
    name: "OS",
    full: "Office of the Secretary",
    description: "Provides secretariat and administrative support",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop",
    icon: "📝"
  },
  {
    name: "BMB",
    full: "Building Management Bureau",
    description: "Manages municipal buildings and facilities",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
    icon: "🏢"
  },
  {
    name: "OMT",
    full: "Office Management & Training",
    description: "Provides office management and staff training",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop",
    icon: "📚"
  },
]

export default function DepartmentsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop"
              alt="Departments"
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
              <span className="text-cyan-200 text-sm font-medium">Municipal Services</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Our Departments
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100 max-w-2xl mx-auto">
              Explore all departments and services of Pola LGU
            </p>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </section>

        {/* Departments Grid */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  All Departments
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept) => (
                  <div key={dept.name} className="group relative h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                    <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden hover:bg-white/15 transition-all cursor-pointer hover:-translate-y-2 p-0 h-full flex flex-col">
                      <div className="relative h-48 overflow-hidden flex-shrink-0">
                        <img 
                          src={dept.image}
                          alt={dept.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 text-4xl">{dept.icon}</div>
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-500"></div>
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold text-cyan-300 mb-2">{dept.name}</h3>
                        <p className="text-xs text-cyan-100/70 mb-3">{dept.full}</p>
                        <p className="text-white/90 text-sm mb-4 flex-grow leading-relaxed">{dept.description}</p>
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:border-cyan-400/50 w-full group"
                        >
                          <Link href={`/departments/${dept.name.toLowerCase()}`} className="flex items-center justify-center gap-2">
                            View Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </Button>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>

              {/* Admin Portal Card */}
              <div className="mt-16 max-w-4xl mx-auto">
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-600/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"></div>
                  <Card className="relative bg-white/10 backdrop-blur-lg border border-white/20 p-8 md:p-12 text-center">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      Department Admin Access
                    </h3>
                    <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
                      For department staff and administrators. Manage your department's content and services.
                    </p>
                    <Button 
                      asChild 
                      size="lg" 
                      className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0 px-8"
                    >
                      <Link href="/admin">Go to Admin Portal</Link>
                    </Button>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop"
              alt="Contact"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Need Assistance?
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                <p className="text-xl text-cyan-100 mb-8">
                  Contact the specific department you need or reach out to our main office
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
  <Button 
    size="lg" 
    className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0"
  >
    Contact Us
  </Button>
</Link>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white/20"
                  >
                    View Office Hours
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