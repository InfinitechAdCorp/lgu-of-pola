"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { ArrowLeft, Mail, Phone, MapPin, Clock, Send, MessageSquare, User } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setSubmitStatus("error")
      setTimeout(() => setSubmitStatus("idle"), 3000)
      return
    }
    
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setSubmitStatus("success")
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    })
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitStatus("idle"), 5000)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+63 (43) 123-4567", "+63 (43) 123-4568"],
      color: "text-cyan-300"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@pola.gov.ph", "mayor@pola.gov.ph"],
      color: "text-blue-300"
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["Municipal Hall Building, Bayanan", "Pola, Oriental Mindoro 5206"],
      color: "text-purple-300"
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Monday - Friday: 8:00 AM - 5:00 PM", "Saturday: 8:00 AM - 12:00 PM"],
      color: "text-orange-300"
    }
  ]

  const departments = [
    "General Inquiry",
    "Mayor's Office",
    "Health Services",
    "Agriculture",
    "Social Welfare",
    "Engineering",
    "Tourism",
    "Business Permits",
    "Other"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&h=900&fit=crop"
              alt="Contact"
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
              <span className="text-cyan-200 text-sm font-medium">Get in Touch</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-cyan-100 max-w-2xl mx-auto">
              We're here to help and answer any questions you might have
            </p>
          </div>

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        </section>

        {/* Contact Form & Info Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Contact Information Cards */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="text-center lg:text-left mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      Contact Information
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto lg:mx-0"></div>
                  </div>

                  {contactInfo.map((info, index) => (
                    <div key={index} className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                      <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 p-6 hover:bg-white/15 transition-all">
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl bg-white/10 ${info.color}`}>
                            <info.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white mb-2">{info.title}</h3>
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-cyan-100 text-sm">
                                {detail}
                              </p>
                            ))}
                          </div>
                        </div>
                      </Card>
                    </div>
                  ))}
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                  <div className="group relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl"></div>
                    <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-10">
                      <div className="mb-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                          Send us a Message
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500"></div>
                      </div>

                      {submitStatus === "success" && (
                        <div className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-400/30 text-green-200">
                          <p className="font-medium">✓ Message sent successfully! We'll get back to you soon.</p>
                        </div>
                      )}

                      {submitStatus === "error" && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-400/30 text-red-200">
                          <p className="font-medium">✕ Please fill in all required fields.</p>
                        </div>
                      )}

                      <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="name" className="block text-sm font-medium text-cyan-100 mb-2">
                              Full Name *
                            </label>
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-300" />
                              <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
                                placeholder="Juan Dela Cruz"
                              />
                            </div>
                          </div>

                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-cyan-100 mb-2">
                              Email Address *
                            </label>
                            <div className="relative">
                              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-300" />
                              <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
                                placeholder="juan@example.com"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-cyan-100 mb-2">
                              Phone Number
                            </label>
                            <div className="relative">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-300" />
                              <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
                                placeholder="+63 912 345 6789"
                              />
                            </div>
                          </div>

                          <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-cyan-100 mb-2">
                              Department/Subject *
                            </label>
                            <div className="relative">
                              <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-300" />
                              <select
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all appearance-none cursor-pointer"
                              >
                                <option value="" className="bg-slate-800">Select a department...</option>
                                {departments.map((dept) => (
                                  <option key={dept} value={dept} className="bg-slate-800">
                                    {dept}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="message" className="block text-sm font-medium text-cyan-100 mb-2">
                            Message *
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows={6}
                            className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all resize-none"
                            placeholder="Tell us how we can help you..."
                          />
                        </div>

                        <Button 
                          onClick={handleSubmit}
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 border-0 py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="w-5 h-5 mr-2" />
                              Send Message
                            </>
                          )}
                        </Button>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Visit Our Office
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                <p className="text-xl text-cyan-100">
                  Find us at the Municipal Hall of Pola
                </p>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl"></div>
                <Card className="relative bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden p-0">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.275606788809!2d121.43536561105671!3d13.145007510998463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bcbb25b3b73adf%3A0xa0c305ffb353781c!2sPola%20Municipal%20Hall!5e0!3m2!1sen!2sph!4v1765863526589!5m2!1sen!2sph"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-[450px] block"
                    title="Pola Municipal Hall Location"
                  ></iframe>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Frequently Asked Questions
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-6"></div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      question: "What are your office hours?",
                      answer: "Our office is open Monday to Friday from 8:00 AM to 5:00 PM, and Saturday from 8:00 AM to 12:00 PM."
                    },
                    {
                      question: "How long does it take to get a response?",
                      answer: "We aim to respond to all inquiries within 24-48 business hours."
                    },
                    {
                      question: "Can I schedule an appointment?",
                      answer: "Yes! Please contact us via phone or email to schedule an appointment with the appropriate department."
                    }
                  ].map((faq, index) => (
                    <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                      <h3 className="text-lg font-bold text-white mb-2">{faq.question}</h3>
                      <p className="text-cyan-100">{faq.answer}</p>
                    </div>
                  ))}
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