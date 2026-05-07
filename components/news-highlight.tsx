import Link from "next/link"

export function NewsHighlight() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div
            className="aspect-[4/3] bg-cover bg-center rounded-lg order-2 md:order-1"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800&q=80')",
            }}
          />
          <div className="order-1 md:order-2">
            <span className="text-sm font-semibold text-blue-700 uppercase tracking-wide">
              News
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Lynx photo wins our public vote
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              {"A photo of a young Iberian lynx playfully throwing its prey in the air has won this year's Nuveen People's Choice Award."}
            </p>
            <Link
              href="/news/lynx-photo-wins"
              className="inline-flex text-blue-700 font-medium hover:underline"
            >
              Read about the winning image →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
