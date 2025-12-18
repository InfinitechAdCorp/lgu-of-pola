"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogOut, Home } from "lucide-react"

interface MobileNavProps {
  department: string
}

export default function MobileNav({ department }: MobileNavProps) {
  const router = useRouter()

  const handleLogout = () => {
    sessionStorage.removeItem("auth")
    router.push("/admin")
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="flex items-center justify-around p-4">
        <Button asChild variant="ghost" size="sm" className="flex flex-col items-center gap-1 h-auto py-2">
          <Link href="/">
            <Home className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="flex flex-col items-center gap-1 h-auto py-2 text-destructive hover:text-destructive"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          <span className="text-xs">Logout</span>
        </Button>
      </div>
    </div>
  )
}
