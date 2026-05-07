"use client"

import Link from "next/link"
import { useState } from "react"
import { Search, Menu, X } from "lucide-react"

const mainNavItems = [
  {
    label: "Visit",
    href: "/visit",
  },
  {
    label: "What's on",
    href: "/whats-on",
  },
  {
    label: "Discover",
    href: "/discover",
  },
  {
    label: "Membership",
    href: "/membership",
  },
  {
    label: "Shop",
    href: "/shop",
  },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200">
      {/* Top bar */}
      <div className="bg-gray-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <span>Open every day, 10:00–17:50</span>
          <div className="hidden md:flex items-center gap-4">
            <Link href="/about" className="hover:underline">About us</Link>
            <Link href="/join" className="hover:underline">Join and support</Link>
            <Link href="/schools" className="hover:underline">Schools</Link>
            <Link href="/science" className="hover:underline">Science</Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">Natural History Museum</span>
              <span className="text-sm text-gray-600">London</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {mainNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-gray-900 font-medium hover:text-blue-700 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full" aria-label="Search">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <Link
              href="/tickets"
              className="hidden sm:inline-flex bg-blue-700 text-white px-4 py-2 rounded font-medium hover:bg-blue-800 transition-colors"
            >
              Get tickets
            </Link>
            <button
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col gap-4">
              {mainNavItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-gray-900 font-medium hover:text-blue-700 transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/tickets"
                className="sm:hidden bg-blue-700 text-white px-4 py-2 rounded font-medium hover:bg-blue-800 transition-colors text-center"
              >
                Get tickets
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
