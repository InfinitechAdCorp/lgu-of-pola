import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { ArrowLeft, Calendar, User } from "lucide-react"

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Discovering Pola's Hidden Gems",
      author: "Tourism Office",
      date: "2025-01-15",
      excerpt: "Explore the best attractions and hidden gems around Pola. From pristine beaches to historic landmarks, discover what makes our town special.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      category: "Travel"
    },
    {
      id: 2,
      title: "Sustainable Farming in Oriental Mindoro",
      author: "MAO",
      date: "2025-01-12",
      excerpt: "Learn about latest sustainable agricultural practices. Our farmers are embracing eco-friendly methods to preserve the land for future generations.",
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop",
      category: "Agriculture"
    },
    {
      id: 3,
      title: "Community Stories from Pola",
      author: "MSWDO",
      date: "2025-01-10",
      excerpt: "Inspiring stories from residents of Pola. Meet the people who make our community strong and vibrant.",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop",
      category: "Community"
    },
    {
      id: 4,
      title: "Preserving Our Heritage Houses",
      author: "Cultural Affairs",
      date: "2025-01-08",
      excerpt: "The importance of maintaining our Spanish-era ancestral homes. These structures tell the story of our town's rich history.",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=400&fit=crop",
      category: "Culture"
    },
    {
      id: 5,
      title: "Coastal Conservation Efforts",
      author: "Environment Office",
      date: "2025-01-05",
      excerpt: "How Pola is protecting its marine resources through community-led conservation programs and sustainable fishing practices.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop",
      category: "Environment"
    },
    {
      id: 6,
      title: "Local Cuisine and Food Culture",
      author: "Tourism Office",
      date: "2025-01-03",
      excerpt: "A culinary journey through Pola's traditional dishes and the stories behind them. Taste the flavors that define our community.",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
      category: "Food"
    },
  ]

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "Travel": "bg-blue-500/20 text-blue-200 border-blue-400/30",
      "Agriculture": "bg-green-500/20 text-green-200 border-green-400/30",
      "Community": "bg-purple-500/20 text-purple-200 border-purple-400/30",
      "Culture": "bg-cyan-500/20 text-cyan-200 border-cyan-400/30",
      "Environment": "bg-teal-500/20 text-teal-200 border-teal-400/30",
      "Food": "bg-orange-500/20 text-orange-200 border-orange-400/30",
    }
    return colors[category] || "bg-cyan-500/20 text-cyan-200 border-cyan-400/30"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600&h=900&fit=crop"
              alt="Blog"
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
              <span className="text-cyan-200 text-sm font-medium">Stories & Insights</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Blog
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100 max-w-2xl mx-auto">
              Stories and insights from Pola Municipality
            </p>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </section>

        {/* Featured Post */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Featured Story
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
              </div>

              <div className="group relative mb-16">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-blue-600/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all"></div>
                <Card className="relative bg-white/10 backdrop-blur-lg border border-white/20 overflow-hidden hover:bg-white/15 transition-all p-0">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative h-64 md:h-full overflow-hidden">
                      <img 
                        src={blogPosts[0].image}
                        alt={blogPosts[0].title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <div className="inline-block mb-4 w-fit">
                        <span className={`px-3 py-1 rounded-full backdrop-blur-sm border text-sm font-medium ${getCategoryColor(blogPosts[0].category)}`}>
                          {blogPosts[0].category}
                        </span>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {blogPosts[0].title}
                      </h3>
                      <div className="flex items-center gap-4 text-cyan-100/80 text-sm mb-4">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {blogPosts[0].author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(blogPosts[0].date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                      <p className="text-white/90 text-lg mb-6 leading-relaxed">
                        {blogPosts[0].excerpt}
                      </p>
                      <Button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0 w-fit">
                        Read Full Article
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Blog Grid */}
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Recent Posts
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogPosts.slice(1).map((post) => (
                  <div key={post.id} className="group relative h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                    <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden hover:bg-white/15 transition-all cursor-pointer hover:-translate-y-2 p-0 h-full flex flex-col">
                      <div className="relative h-48 overflow-hidden flex-shrink-0">
                        <img 
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute top-4 left-4">
                          <span className={`px-3 py-1 rounded-full backdrop-blur-sm border text-xs font-medium ${getCategoryColor(post.category)}`}>
                            {post.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
                        <p className="text-cyan-100 flex-grow mb-4">{post.excerpt}</p>
                        <div className="flex items-center justify-between text-sm text-cyan-100/70 pt-4 border-t border-white/10">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(post.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              <div className="mt-12 text-center">
                <Button size="lg" className="bg-white/10 backdrop-blur-sm text-white font-bold border-2 border-white/30 hover:bg-white/20">
                  Load More Articles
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
                  Never Miss a Story
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                <p className="text-xl text-cyan-100 mb-8">
                  Subscribe to get the latest blog posts delivered to your inbox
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