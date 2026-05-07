import Link from "next/link"

const footerLinks = {
  visit: [
    { label: "Plan your visit", href: "/visit" },
    { label: "Opening times", href: "/visit/opening-times" },
    { label: "Getting here", href: "/visit/getting-here" },
    { label: "Accessibility", href: "/visit/accessibility" },
    { label: "Galleries and museum map", href: "/visit/galleries" },
    { label: "Facilities", href: "/visit/facilities" },
  ],
  whatsOn: [
    { label: "Exhibitions", href: "/whats-on/exhibitions" },
    { label: "Events", href: "/whats-on/events" },
    { label: "After hours", href: "/whats-on/after-hours" },
    { label: "Courses", href: "/whats-on/courses" },
  ],
  discover: [
    { label: "News", href: "/discover/news" },
    { label: "Collections", href: "/discover/collections" },
    { label: "The Museum blog", href: "/discover/blog" },
    { label: "A-Z of species", href: "/discover/species" },
  ],
  about: [
    { label: "About us", href: "/about" },
    { label: "Join and support", href: "/join" },
    { label: "Press room", href: "/press" },
    { label: "Careers", href: "/careers" },
    { label: "Contact us", href: "/contact" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Museum locations */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">The Natural History Museum, London</h3>
              <p className="text-gray-400 mb-2">Open daily 10:00-17:50</p>
              <p className="text-gray-400 mb-4">Closed 24-26 December</p>
              <address className="text-gray-400 not-italic">
                Cromwell Road<br />
                London SW7 5BD
              </address>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">The Natural History Museum at Tring</h3>
              <p className="text-gray-400 mb-2">Open Tuesday-Sunday and bank holidays</p>
              <p className="text-gray-400 mb-2">10:00-17:00 (last entry 16:00)</p>
              <p className="text-gray-400 mb-4">Closed 24-26 December</p>
              <address className="text-gray-400 not-italic">
                Akeman Street<br />
                Tring<br />
                Hertfordshire HP23 6AP
              </address>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold mb-4">Visit</h4>
            <ul className="space-y-2">
              {footerLinks.visit.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">{"What's on"}</h4>
            <ul className="space-y-2">
              {footerLinks.whatsOn.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Discover</h4>
            <ul className="space-y-2">
              {footerLinks.discover.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">About</h4>
            <ul className="space-y-2">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © The Trustees of The Natural History Museum, London
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of use
              </Link>
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy notice
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookies
              </Link>
              <Link href="/accessibility-statement" className="text-gray-400 hover:text-white transition-colors">
                Accessibility statement
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
