import Link from "next/link"

const exhibitions = [
  {
    title: "Visions of Nature",
    date: "Until October 2026",
    price: "£9.95",
    memberPrice: "Members: £7.95",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&q=80",
    href: "/exhibitions/visions-of-nature",
  },
  {
    title: "Our Story with David Attenborough",
    date: "Until August 2026",
    price: "From £20",
    memberPrice: "Members: from £10",
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=600&q=80",
    href: "/exhibitions/our-story",
  },
  {
    title: "Jurassic Oceans: Monsters of the Deep",
    date: "Opens Friday 22 May",
    price: "From £15",
    memberPrice: "Members: free",
    image: "https://images.unsplash.com/photo-1582769923195-c6e60dc1d8dc?w=600&q=80",
    href: "/exhibitions/jurassic-oceans",
  },
  {
    title: "Generation Hope",
    date: "Thursday 23 April – Sunday 26 April",
    price: "Free",
    memberPrice: "Booking required",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80",
    href: "/exhibitions/generation-hope",
  },
]

export function ExhibitionsSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Exhibitions and events
          </h2>
          <Link
            href="/whats-on"
            className="hidden md:inline-flex text-blue-700 font-medium hover:underline"
          >
            See all exhibitions and events →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {exhibitions.map((exhibition) => (
            <Link
              key={exhibition.title}
              href={exhibition.href}
              className="group"
            >
              <div
                className="aspect-[3/4] bg-cover bg-center rounded-lg mb-4 group-hover:opacity-90 transition-opacity"
                style={{ backgroundImage: `url('${exhibition.image}')` }}
              />
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-1">
                {exhibition.title}
              </h3>
              <p className="text-gray-600 text-sm mb-2">{exhibition.date}</p>
              <p className="text-gray-900 font-medium">{exhibition.price}</p>
              <p className="text-gray-600 text-sm">{exhibition.memberPrice}</p>
            </Link>
          ))}
        </div>

        <Link
          href="/whats-on"
          className="md:hidden inline-flex text-blue-700 font-medium hover:underline mt-8"
        >
          See all exhibitions and events →
        </Link>
      </div>
    </section>
  )
}
