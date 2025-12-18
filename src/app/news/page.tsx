import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

export default function NewsPage() {
  const newsItems = [
    {
      id: 1,
      title: "Community Beach Cleanup Initiative",
      date: "December 15, 2025",
      category: "Environment",
      excerpt: "Join us for our monthly beach cleanup event at Bihiya Beach. Together, we keep our paradise pristine.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Heritage Houses Restoration Project",
      date: "December 12, 2025",
      category: "Culture",
      excerpt: "Mayor announces new funding for the preservation of Spanish-era ancestral houses in the town proper.",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      title: "New Tourism Package Launched",
      date: "December 10, 2025",
      category: "Tourism",
      excerpt: "Discover Pola's hidden gems with our new eco-tourism packages featuring local guides and sustainable activities.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Local Fishermen Receive New Equipment",
      date: "December 8, 2025",
      category: "Economy",
      excerpt: "Municipal government provides modern fishing equipment to support local fishermen and boost the fishing industry.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Annual Festival Preparation Underway",
      date: "December 5, 2025",
      category: "Events",
      excerpt: "Preparations for the annual Pola Beach Festival are in full swing. Expect cultural performances and local cuisine.",
      image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=400&fit=crop"
    },
    {
      id: 6,
      title: "Vintage Bike Cafe Wins Regional Award",
      date: "December 3, 2025",
      category: "Business",
      excerpt: "Local favorite Vintage Bike Cafe recognized as Best Small Business in Oriental Mindoro for 2025.",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&h=900&fit=crop"
              alt="News"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-slate-900"></div>
          </div>

          <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/30">
              <span className="text-cyan-200 text-sm font-medium">Stay Updated</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              News & Updates
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100 max-w-2xl mx-auto">
              Latest stories from Pola, Oriental Mindoro
            </p>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </section>

        {/* News Grid Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              {/* Featured News */}
              <div className="mb-16">
                <div className="text-center mb-12">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Featured Story
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
                </div>

                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-600/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"></div>
                  <Card className="relative bg-white/10 backdrop-blur-lg border border-white/20 overflow-hidden hover:bg-white/15 transition-all p-0">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="relative h-64 md:h-full overflow-hidden">
                        <img 
                          src={newsItems[0].image}
                          alt={newsItems[0].title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
                      </div>
                      <div className="p-8 md:p-12 flex flex-col justify-center">
                        <div className="inline-block mb-4">
                          <span className="px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-300/30 text-cyan-200 text-sm font-medium">
                            {newsItems[0].category}
                          </span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                          {newsItems[0].title}
                        </h3>
                        <p className="text-cyan-100/80 text-sm mb-4">{newsItems[0].date}</p>
                        <p className="text-white/90 text-lg mb-6 leading-relaxed">
                          {newsItems[0].excerpt}
                        </p>
                        <Button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0 w-fit">
                          Read Full Story
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Recent News Grid */}
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Recent News
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {newsItems.slice(1).map((item) => (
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
                          <span className="px-3 py-1 rounded-full bg-cyan-400/20 backdrop-blur-sm border border-cyan-300/30 text-cyan-200 text-xs font-medium">
                            {item.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <p className="text-cyan-100/70 text-sm mb-2">{item.date}</p>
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
                  Load More News
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop"
              alt="Newsletter"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Stay Connected
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                <p className="text-xl text-cyan-100 mb-8">
                  Subscribe to our newsletter for the latest updates from Pola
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