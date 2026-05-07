import Link from "next/link"

const attractions = [
  {
    title: "Dinosaurs Gallery",
    location: "Hintze Hall floor 2",
    image: "https://images.unsplash.com/photo-1525877442103-5ddb2089b2bb?w=600&q=80",
    href: "/visit/galleries/dinosaurs",
  },
  {
    title: "Evolution Garden",
    location: "",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80",
    href: "/visit/galleries/evolution-garden",
  },
  {
    title: "Mammals Gallery",
    location: "",
    image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80",
    href: "/visit/galleries/mammals",
  },
  {
    title: "Earth Hall",
    location: "",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
    href: "/visit/galleries/earth-hall",
  },
  {
    title: "Hope the blue whale",
    location: "Hintze Hall",
    image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=600&q=80",
    href: "/visit/galleries/hope",
  },
]

export function StarAttractions() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {"Don't miss these"}
          </h2>
          <p className="text-lg text-gray-600">
            {"Check out our star attractions, they're permanently on display and always free to visit"}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {attractions.map((attraction) => (
            <Link
              key={attraction.title}
              href={attraction.href}
              className="group"
            >
              <div
                className="aspect-square bg-cover bg-center rounded-lg mb-3 group-hover:opacity-90 transition-opacity"
                style={{ backgroundImage: `url('${attraction.image}')` }}
              />
              <h3 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                {attraction.title}
              </h3>
              {attraction.location && (
                <p className="text-gray-600 text-sm">{attraction.location}</p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
