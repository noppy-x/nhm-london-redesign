import Link from "next/link"

export function WPYFeature() {
  return (
    <section className="bg-gray-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div
            className="aspect-[4/3] bg-cover bg-center rounded-lg"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800&q=80')",
            }}
          />
          <div>
            <span className="text-sm font-semibold text-blue-700 uppercase tracking-wide">
              Featured Exhibition
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Wildlife Photographer of the Year
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our world-famous exhibition celebrating the diversity and wonder of life on Earth.
            </p>
            <p className="text-gray-600 mb-6">
              Until Sunday 12 July
            </p>
            <Link
              href="/exhibitions/wildlife-photographer"
              className="inline-flex bg-blue-700 text-white px-6 py-3 rounded font-medium hover:bg-blue-800 transition-colors"
            >
              Book tickets
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
