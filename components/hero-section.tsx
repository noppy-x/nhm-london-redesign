import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gray-900 text-white">
      {/* Background image placeholder */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/50">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=1920&q=80')",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Come curious, leave inspired
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-gray-200">
            Open every day, 10:00–17:50
          </p>
          <p className="text-lg mb-8 text-gray-300">
            Skip the queue with any ticket or membership
          </p>
          <Link
            href="/tickets"
            className="inline-flex bg-white text-gray-900 px-8 py-4 rounded font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            Get free entry ticket
          </Link>
        </div>
      </div>
    </section>
  )
}
