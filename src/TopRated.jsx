import React from "react";

const products = [
  {
    id: 1,
    title: "Beltinger Denim Belt Made Leather",
    img: "public/t1.jpg",
    price: "$50",
  },
  {
    id: 2,
    title: "Mahza Woman Sweater Autumn And Winter",
    img: "public/t2.webp",
    price: "$500",
  },
  {
    id: 3,
    title: "Maidenform Pure Comfort Lace Bralette",
    img: "public/p3.jpg",
    price: "$400",
  },
  {
    id: 4,
    title: "Gildan mens Heavy Cotton Adult T-Shirt",
    img: "public/p4.jpg",
    price: "$189 - $200",
    badge: "-6%",
  },
  {
    id: 5,
    title: "Happy Cherry Kids Down Cotton Vest Winter",
    img: "public/p5.jpg",
    price: "$25",
  },
];

const TopRated = () => {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Heading */}
        <h2 className="mb-10 text-center text-2xl font-semibold text-gray-900">
          Top Rated Products
        </h2>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {products.map((item) => (
            <div
              key={item.id}
              className="group rounded-lg bg-gray-50 p-4 transition hover:shadow-md"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-md">
                {item.badge && (
                  <span className="absolute left-2 top-2 rounded bg-black px-2 py-1 text-xs text-white">
                    {item.badge}
                  </span>
                )}

                <img
                  src={item.img}
                  alt={item.title}
                  className="h-56 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Title */}
              <p className="mt-4 line-clamp-2 text-center text-sm text-gray-800">
                {item.title}
              </p>

              {/* Price */}
              <p className="mt-2 text-center text-sm font-semibold text-gray-900">
                {item.price}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TopRated;
