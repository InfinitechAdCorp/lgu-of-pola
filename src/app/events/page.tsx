import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { ArrowLeft, Calendar, MapPin, Clock } from "lucide-react"

export default function EventsPage() {
  const events = [
    {
      id: 1,
      title: "Health Screening Campaign",
      date: "2025-02-01",
      time: "8:00 AM - 3:00 PM",
      location: "Municipal Health Center",
      type: "Healthcare",
      description: "Free health screening for all residents including blood pressure monitoring, diabetes testing, and general health consultation.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Beach Cleanup Drive",
      date: "2025-02-10",
      time: "6:00 AM - 10:00 AM",
      location: "Pola Beach",
      type: "Community",
      description: "Join us for our monthly environmental initiative to keep our beautiful beaches clean and pristine for future generations.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Agricultural Training Workshop",
      date: "2025-02-15",
      time: "1:00 PM - 5:00 PM",
      location: "MAGO Office",
      type: "Training",
      description: "Learn modern farming techniques and sustainable agriculture practices from expert agricultural specialists.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Heritage House Tours",
      date: "2025-02-20",
      time: "9:00 AM - 4:00 PM",
      location: "Town Proper",
      type: "Culture",
      description: "Guided tours of our Spanish-era ancestral houses, showcasing the rich history and architecture of Pola.",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Youth Sports Festival",
      date: "2025-02-25",
      time: "7:00 AM - 5:00 PM",
      location: "Municipal Sports Complex",
      type: "Sports",
      description: "Annual sports competition featuring basketball, volleyball, and track and field events for youth participants.",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop"
    },
    {
      id: 6,
      title: "Local Business Expo",
      date: "2025-03-01",
      time: "10:00 AM - 6:00 PM",
      location: "Town Plaza",
      type: "Business",
      description: "Showcase of local businesses, products, and services. Opportunity for networking and discovering local entrepreneurs.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop"
    }
  ]

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      "Healthcare": "bg-red-500/20 text-red-200 border-red-400/30",
      "Community": "bg-green-500/20 text-green-200 border-green-400/30",
      "Training": "bg-blue-500/20 text-blue-200 border-blue-400/30",
      "Culture": "bg-purple-500/20 text-purple-200 border-purple-400/30",
      "Sports": "bg-orange-500/20 text-orange-200 border-orange-400/30",
      "Business": "bg-cyan-500/20 text-cyan-200 border-cyan-400/30",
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
              src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1600&h=900&fit=crop"
              alt="Events"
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
              <span className="text-cyan-200 text-sm font-medium">What's Happening</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Events
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100 max-w-2xl mx-auto">
              Upcoming events in Pola Municipality
            </p>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </section>

        {/* Events Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Upcoming Events
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <div key={event.id} className="group relative h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                    <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden hover:bg-white/15 transition-all cursor-pointer hover:-translate-y-2 p-0 h-full flex flex-col">
                      <div className="relative h-48 overflow-hidden flex-shrink-0">
                        <img 
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute top-4 left-4">
                          <span className={`px-3 py-1 rounded-full backdrop-blur-sm border text-xs font-medium ${getTypeColor(event.type)}`}>
                            {event.type}
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-lg px-3 py-2">
                            <div className="text-cyan-200 text-xs font-medium">
                              {new Date(event.date).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold text-white mb-3">{event.title}</h3>
                        <p className="text-cyan-100 flex-grow mb-4 text-sm">{event.description}</p>
                        
                        <div className="space-y-2 pt-4 border-t border-white/10">
                          <div className="flex items-center gap-2 text-sm text-cyan-100/80">
                            <Clock className="w-4 h-4 text-cyan-300" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-cyan-100/80">
                            <MapPin className="w-4 h-4 text-cyan-300" />
                            <span>{event.location}</span>
                          </div>
                        </div>

                        <Button className="mt-4 w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0">
                          Learn More
                        </Button>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>

              {/* View Calendar Button */}
              <div className="mt-12 text-center">
                <Button size="lg" className="bg-white/10 backdrop-blur-sm text-white font-bold border-2 border-white/30 hover:bg-white/20">
                  <Calendar className="w-5 h-5 mr-2" />
                  View Full Calendar
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Event Categories Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop"
              alt="Categories"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-5xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Event Categories
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                  <p className="text-xl text-cyan-100">
                    Explore events by category
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {["Healthcare", "Community", "Training", "Culture", "Sports", "Business"].map((category) => (
                    <button
                      key={category}
                      className={`p-4 rounded-xl backdrop-blur-sm border transition-all hover:scale-105 ${getTypeColor(category)}`}
                    >
                      <span className="font-bold">{category}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subscribe Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Never Miss an Event
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                <p className="text-xl text-cyan-100 mb-8">
                  Get notified about upcoming events in your area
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