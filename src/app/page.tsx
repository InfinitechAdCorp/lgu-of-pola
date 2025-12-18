import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/beach.jpg"
              alt="Pola Beach"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-slate-900"></div>
          </div>

          <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/30">
              <span className="text-cyan-200 text-sm font-medium">Welcome to Paradise</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Pola Beach
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100 max-w-2xl mx-auto">
              Where Paradise Meets Tranquility
            </p>
            <p className="text-lg text-white/80 mb-10 max-w-xl mx-auto">
              Stretching along the eastern coast of Oriental Mindoro, discover miles of pristine shoreline and crystal-clear waters
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0">
                <Link href="#about">Explore Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm text-white font-bold border-2 border-white/30 hover:bg-white/20">
                <Link href="/departments">View Departments</Link>
              </Button>
            </div>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </section>

        {/* Attractions Section */}
        <section id="attractions" className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Discover Our Attractions
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  icon: "🏛️", 
                  title: "Heritage Houses", 
                  desc: "Spanish-era ancestral houses comparable to Vigan, beautifully preserved since colonial times",
                  image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=400&fit=crop"
                },
                { 
                  icon: "🏖️", 
                  title: "Bihiya Beach", 
                  desc: "Gorgeous creamy white sand with pristine waters and laid-back coastal appeal",
                  image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop"
                },
                { 
                  icon: "☕", 
                  title: "Vintage Bike Cafe", 
                  desc: "Unique vintage bike shop serving good coffee at affordable prices in town proper",
                  image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop"
                },
                { 
                  icon: "💊", 
                  title: "Spanish Pharmacy", 
                  desc: "Historic pharmacy from Spanish colonial era, a glimpse into Pola's rich heritage",
                  image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop"
                }
              ].map((item, i) => (
                <div key={i} className="group relative h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                  <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden hover:bg-white/15 transition-all cursor-pointer hover:-translate-y-2 p-0 h-full flex flex-col">
                    <div className="relative h-48 overflow-hidden flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 text-4xl">{item.icon}</div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-cyan-100 flex-grow">{item.desc}</p>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* History Section with Image */}
        <section id="about" className="py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/lakeview.webp"
              alt="Historical"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our History</h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                  <p className="text-2xl font-semibold text-cyan-200">
                    A Legacy of Resilience and Growth
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src="/house.webp"
                      alt="Pola Heritage"
                      className="w-full h-64 object-cover"
                    />
                  </div>

                  <div className="space-y-4 text-white/90">
                    <p className="leading-relaxed">
                      Pola's history dates back to the Spanish colonial era when it was established as a small fishing and farming community along the eastern coast of Mindoro Island.
                    </p>
                    <p className="leading-relaxed">
                      Throughout the years, Pola has grown from a quiet coastal settlement into a thriving municipality with important agricultural and fishing industries.
                    </p>
                    <p className="leading-relaxed">
                      Today, Pola stands as a testament to resilience and industrious spirit, preserving cultural heritage while embracing modern development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Geography Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Geography</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-600/30 rounded-3xl blur-xl group-hover:blur-2xl transition-all"></div>
                <Card className="relative bg-white/10 backdrop-blur-lg border border-white/20 overflow-hidden hover:scale-105 transition-transform p-0">
                  <img
                    src="/polabay.webp"
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3">Pola Bay & Coastal Plains</h3>
                    <p className="text-cyan-100 leading-relaxed">
                      Located on the eastern coast facing Pola Bay, the town features coastal plains perfect for agriculture and fishing, with the Casiligan River estuary at the Poblacion.
                    </p>
                  </div>
                </Card>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-cyan-600/30 rounded-3xl blur-xl group-hover:blur-2xl transition-all"></div>
                <Card className="relative bg-white/10 backdrop-blur-lg border border-white/20 overflow-hidden hover:scale-105 transition-transform p-0">
                  <img
                    src="/mountainrange.webp"
                    alt="Mountain Ranges"
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3">Green Mountain Ranges</h3>
                    <p className="text-cyan-100 leading-relaxed">
                      Surrounded by abundant green mountain ranges and rocky hills to the west, providing a mountainous terrain with scenic vistas and fertile valleys.
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Departments Section */}
        <section id="departments" className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Departments</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                <p className="text-xl text-cyan-100">
                  Access department-specific services and information
                </p>
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  { name: "MSWDO", full: "Social Welfare & Development", href: "/departments" },
                  { name: "MHO", full: "Municipal Health Office", href: "/departments" },
                  { name: "MAGO", full: "Agriculture & Guerrilla Office", href: "/departments" },
                  { name: "MAO", full: "Municipal Agriculture Office", href: "/departments" },
                  { name: "Accounting", full: "Accounting Department", href: "/departments" },
                  { name: "MPDO", full: "Planning & Development Office", href: "/departments" },
                  { name: "HRM", full: "Human Resource Management", href: "/departments" },
                  { name: "OMD", full: "Operations Management Division", href: "/departments" },
                  { name: "RRM", full: "Records & Registry Management", href: "/departments" },
                  { name: "OS", full: "Office of the Secretary", href: "/departments" },
                  { name: "BMB", full: "Building Management Bureau", href: "/departments" },
                  { name: "OMT", full: "Office Management & Training", href: "/departments" },
                ].map((dept) => (
                  <Link key={dept.name} href={dept.href}>
                    <Card className="p-4 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all cursor-pointer h-full hover:-translate-y-1">
                      <h3 className="font-bold text-cyan-300 mb-2 text-base">{dept.name}</h3>
                      <p className="text-sm text-white/80">{dept.full}</p>
                    </Card>
                  </Link>
                ))}
              </div>

            
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}