import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/beach.jpg"
              alt="Pola Beach"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-blue-900/70 to-slate-900"></div>
          </div>

          <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              About Pola
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-cyan-100 max-w-3xl mx-auto">
              Discover Our Story, Our People, and Our Vision
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all"></div>
                <Card className="relative bg-white/10 backdrop-blur-lg border border-white/20 p-8 hover:bg-white/15 transition-all h-full">
                  <div className="text-6xl mb-6">🎯</div>
                  <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mb-6"></div>
                  <p className="text-white/90 leading-relaxed text-lg">
                    To provide quality services that promote sustainable development, enhance the welfare of our constituents, and preserve the natural beauty and cultural heritage of Pola for future generations.
                  </p>
                </Card>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-600/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all"></div>
                <Card className="relative bg-white/10 backdrop-blur-lg border border-white/20 p-8 hover:bg-white/15 transition-all h-full">
                  <div className="text-6xl mb-6">👁️</div>
                  <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mb-6"></div>
                  <p className="text-white/90 leading-relaxed text-lg">
                    A progressive, peaceful, and resilient municipality where every citizen enjoys quality life, empowered communities thrive, and sustainable tourism flourishes in harmony with nature.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Municipal Profile */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Municipal Profile</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
            </div>

            <div className="max-w-5xl mx-auto">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                  { icon: "📍", label: "Location", value: "Oriental Mindoro, MIMAROPA" },
                  { icon: "👥", label: "Population", value: "32,000+ residents" },
                  { icon: "🏘️", label: "Barangays", value: "25 barangays" },
                  { icon: "📏", label: "Land Area", value: "160 sq. kilometers" }
                ].map((item, i) => (
                  <Card key={i} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 text-center hover:bg-white/15 transition-all">
                    <div className="text-5xl mb-3">{item.icon}</div>
                    <h3 className="text-cyan-300 font-bold text-lg mb-2">{item.label}</h3>
                    <p className="text-white/90 font-medium">{item.value}</p>
                  </Card>
                ))}
              </div>

              <Card className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 md:p-10">
                <h3 className="text-2xl font-bold text-cyan-300 mb-6">About Pola Municipality</h3>
                <div className="space-y-4 text-white/90 leading-relaxed">
                  <p>
                    Pola is a first-class municipality located on the eastern coast of Oriental Mindoro, facing the pristine waters of Pola Bay. Known for its rich Spanish colonial heritage, the town boasts well-preserved ancestral houses that rival those of Vigan.
                  </p>
                  <p>
                    The municipality's economy thrives on agriculture, fishing, and emerging eco-tourism. Our fertile coastal plains produce abundant rice, coconut, and various crops, while our fishing communities sustainably harvest the bounty of Pola Bay.
                  </p>
                  <p>
                    With 25 barangays, Pola serves as a vital commercial and administrative center in the province, offering modern services while maintaining its charming small-town character and deep respect for tradition.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Core Values</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
              <p className="text-xl text-cyan-100">Guiding principles that shape our community</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                { 
                  icon: "🤝", 
                  title: "Unity", 
                  desc: "Working together as one community toward shared prosperity and progress"
                },
                { 
                  icon: "💚", 
                  title: "Sustainability", 
                  desc: "Protecting our environment and resources for future generations"
                },
                { 
                  icon: "⚖️", 
                  title: "Integrity", 
                  desc: "Upholding transparency, accountability, and ethical governance"
                },
                { 
                  icon: "🌟", 
                  title: "Excellence", 
                  desc: "Delivering quality services that exceed expectations"
                },
                { 
                  icon: "❤️", 
                  title: "Compassion", 
                  desc: "Caring for the welfare and dignity of every resident"
                },
                { 
                  icon: "🚀", 
                  title: "Innovation", 
                  desc: "Embracing new ideas and technologies for better solutions"
                }
              ].map((value, i) => (
                <div key={i} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-lg group-hover:blur-xl transition-all"></div>
                  <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 p-6 hover:bg-white/15 transition-all h-full">
                    <div className="text-5xl mb-4">{value.icon}</div>
                    <h3 className="text-xl font-bold text-cyan-300 mb-3">{value.title}</h3>
                    <p className="text-white/80 leading-relaxed">{value.desc}</p>
                  </Card>
                </div>
              ))}
            </div>
              </div>
          </section>

        {/* Government Structure */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&h=900&fit=crop"
              alt="Government"
              className="w-full h-full object-cover opacity-10"
            />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Local Government</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
              <p className="text-xl text-cyan-100">Serving the people of Pola with dedication</p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { role: "Municipal Mayor", name: "Hon. [Mayor Name]", icon: "👔" },
                  { role: "Vice Mayor", name: "Hon. [Vice Mayor Name]", icon: "🎓" },
                  { role: "Sangguniang Bayan", name: "Council Members", icon: "👥" }
                ].map((official, i) => (
                  <Card key={i} className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 text-center hover:bg-white/15 transition-all">
                    <div className="text-6xl mb-4">{official.icon}</div>
                    <h3 className="text-cyan-300 font-bold text-lg mb-2">{official.role}</h3>
                    <p className="text-white/90">{official.name}</p>
                  </Card>
                ))}
              </div>

              <Card className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 mt-8">
                <h3 className="text-2xl font-bold text-white mb-4 text-center">Contact Us</h3>
                <div className="grid sm:grid-cols-2 gap-6 text-white/90">
                  <div>
                    <p className="font-semibold text-cyan-300 mb-2">📍 Address</p>
                    <p>Municipal Hall, Pola, Oriental Mindoro</p>
                  </div>
                  <div>
                    <p className="font-semibold text-cyan-300 mb-2">📞 Contact</p>
                    <p>Tel: (043) XXX-XXXX</p>
                  </div>
                  <div>
                    <p className="font-semibold text-cyan-300 mb-2">📧 Email</p>
                    <p>info@pola.gov.ph</p>
                  </div>
                  <div>
                    <p className="font-semibold text-cyan-300 mb-2">⏰ Office Hours</p>
                    <p>Mon-Fri: 8:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-lg border border-white/20 rounded-3xl p-12">
                <h2 className="text-4xl font-bold text-white mb-6">Visit Pola Today</h2>
                <p className="text-xl text-cyan-100 mb-8">
                  Experience the perfect blend of heritage, nature, and warm Filipino hospitality
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0">
                    <Link href="/events">Upcoming Events</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm text-white font-bold border-2 border-white/30 hover:bg-white/20">
                    <Link href="/departments">Our Services</Link>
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