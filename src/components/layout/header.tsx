"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"

const DEPARTMENTS = [
  { name: "MSWDO", href: "/departments/mswdo" },
  { name: "MHO", href: "/departments/mho" },
  { name: "MAGO", href: "/departments/mago" },
  { name: "MAO", href: "/departments/mao" },
  { name: "Accounting", href: "/departments/accounting" },
  { name: "MPDO", href: "/departments/mpdo" },
  { name: "HRM", href: "/departments/hrm" },
  { name: "OMD", href: "/departments/omd" },
  { name: "RRM", href: "/departments/rrm" },
  { name: "OS", href: "/departments/os" },
  { name: "BMB", href: "/departments/bmb" },
  { name: "OMT", href: "/departments/omt" },
  { name: "OMO", href: "/departments/omo" },
  { name: "Tourism", href: "/departments/tourism" },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDeptOpen, setIsDeptOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 shadow-md backdrop-blur-md bg-gray-900/30 border-b border-gray-800/50">
      <div className="container mx-auto px-4 md:px-6">

        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
         <Link href="/" className="flex items-center gap-6">
  {/* Logo Container */}
  <div className="w-8 h-8 md:w-16 md:h-16 relative flex-shrink-0">
    <Image
      src="/logo3.png"   // Replace with your actual logo
      alt="Pola Logo"
      fill
      style={{ objectFit: "contain" }} // Keeps aspect ratio
    />
  </div>

  {/* Logo Text */}
  <div className="flex flex-col">
    <span className="hidden sm:block font-bold text-white text-2xl md:text-4xl">POLA</span>
    <span className="hidden sm:block text-white/90 text-base md:text-xl">Oriental Mindoro</span>
  </div>
</Link>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className={`transition-colors font-medium ${pathname === "/" ? "text-blue-400" : "text-white hover:text-primary-foreground"}`}>Home</Link>
            <Link href="/about" className={`transition-colors font-medium ${pathname === "/about" ? "text-blue-400" : "text-white hover:text-primary-foreground"}`}>About</Link>
            <Link href="/news" className={`transition-colors font-medium ${pathname === "/news" ? "text-blue-400" : "text-white hover:text-primary-foreground"}`}>News</Link>
            <Link href="/announcements" className={`transition-colors font-medium ${pathname === "/announcements" ? "text-blue-400" : "text-white hover:text-primary-foreground"}`}>Announcements</Link>
            <Link href="/blog" className={`transition-colors font-medium ${pathname === "/blog" ? "text-blue-400" : "text-white hover:text-primary-foreground"}`}>Blog</Link>
            <Link href="/events" className={`transition-colors font-medium ${pathname === "/events" ? "text-blue-400" : "text-white hover:text-primary-foreground"}`}>Events</Link>

            {/* Departments Dropdown - Horizontal */}
            <div className="relative group">
              <button className={`flex items-center gap-1 transition-colors font-medium px-3 py-2 rounded-lg group-hover:bg-white/10 ${pathname.startsWith("/departments") ? "text-blue-400" : "text-white hover:text-primary-foreground"}`}>
                Departments
                <ChevronDown className="w-4 h-4" />
              </button>

              <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-4 px-5 border border-gray-200">
                <div className="grid grid-cols-4 gap-x-4 gap-y-2 w-max">
                  {DEPARTMENTS.map((dept) => (
                    <Link
                      key={dept.name}
                      href={dept.href}
                      className={`px-4 py-2.5 transition-colors text-sm font-medium rounded-md whitespace-nowrap ${
                        pathname === dept.href 
                          ? "bg-blue-600 text-white" 
                          : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      }`}
                    >
                      {dept.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 border-t border-white/20 pt-4">
            <Link href="/" className={`block px-4 py-2 rounded-md ${pathname === "/" ? "bg-blue-600 text-white" : "text-white hover:bg-white/10"}`} onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/about" className={`block px-4 py-2 rounded-md ${pathname === "#about" ? "bg-blue-600 text-white" : "text-white hover:bg-white/10"}`} onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/news" className={`block px-4 py-2 rounded-md ${pathname === "/news" ? "bg-blue-600 text-white" : "text-white hover:bg-white/10"}`} onClick={() => setIsOpen(false)}>News</Link>
            <Link href="/announcements" className={`block px-4 py-2 rounded-md ${pathname === "/announcements" ? "bg-blue-600 text-white" : "text-white hover:bg-white/10"}`} onClick={() => setIsOpen(false)}>Announcements</Link>
            <Link href="/blog" className={`block px-4 py-2 rounded-md ${pathname === "/blog" ? "bg-blue-600 text-white" : "text-white hover:bg-white/10"}`} onClick={() => setIsOpen(false)}>Blog</Link>
            <Link href="/events" className={`block px-4 py-2 rounded-md ${pathname === "/events" ? "bg-blue-600 text-white" : "text-white hover:bg-white/10"}`} onClick={() => setIsOpen(false)}>Events</Link>

            <button
              onClick={() => setIsDeptOpen(!isDeptOpen)}
              className="flex items-center gap-1 w-full px-4 py-2 text-white hover:bg-white/10 rounded-md"
            >
              Departments
              <ChevronDown className={`w-4 h-4 transition-transform ${isDeptOpen ? "rotate-180" : ""}`} />
            </button>

            {isDeptOpen && (
              <div className="bg-white/10 rounded-lg mx-2 py-2">
                {DEPARTMENTS.map((dept) => (
                  <Link
                    key={dept.name}
                    href={dept.href}
                    className={`block px-4 py-2 text-sm ${
                      pathname === dept.href 
                        ? "bg-blue-600 text-white" 
                        : "text-white hover:bg-white/20"
                    }`}
                    onClick={() => {
                      setIsOpen(false)
                      setIsDeptOpen(false)
                    }}
                  >
                    {dept.name}
                  </Link>
                ))}
              </div>
            )}
          </nav>
        )}

      </div>
    </header>
  )
}