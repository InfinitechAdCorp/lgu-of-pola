import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground border-t border-border">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">Pola LGU</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Municipal Government Information System serving Pola, Oriental Mindoro with excellence and transparency.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/departments"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Departments
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/80">Social Services</li>
              <li className="text-primary-foreground/80">Health Services</li>
              <li className="text-primary-foreground/80">Agriculture Support</li>
              <li className="text-primary-foreground/80">Tourism Info</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-primary-foreground/80 text-sm">
              Municipal Hall
              <br />
              Pola, Oriental Mindoro
              <br />
              Philippines
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <p className="text-center text-primary-foreground/70 text-sm">
            © 2025 Pola Local Government Unit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
