import React from "react";

const products = [
  {
    id: 1,
    title: "Casual Sleeveless Striped Women Brown Top",
    img: "public/p1.jpg",
    discount: "-7%",
    timer: "45d : 17h : 00m : 35s",
    price: 279,
    oldPrice: 300,
  },
  {
    id: 2,
    title: "Hand Knitted Women’s Woolen Socks",
    img: "public/p2.jpg",
    discount: "-17%",
    timer: "43d : 17h : 00m : 35s",
    price: 30,
    oldPrice: 36,
  },
  {
    id: 3,
    title: "Katie Holmes shuffles her Ugg boots",
    img: "public/p3.jpg",
    price: 36,
  },
  {
    id: 4,
    title: "Men’s Solid Polo Neck 100% Cotton Blue",
    img: "public/p4.jpg",
    price: 299,
  },
  {
    id: 5,
    title: "Men Letter Label Decor Woolen Beanie Hat",
    img: "public/p5.jpg",
    discount: "-17%",
    timer: "45d : 17h : 00m : 35s",
    price: 249,
    oldPrice: 300,
  },
];

const HandPicked = () => {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <h2 className="mb-10 text-center text-2xl font-semibold text-gray-900">
          Hand-Picked Daily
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
                {item.discount && (
                  <span className="absolute left-2 top-2 rounded bg-black px-2 py-1 text-xs text-white">
                    {item.discount}
                  </span>
                )}

                <img
                  src={item.img}
                  alt={item.title}
                  className="h-56 w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Timer */}
              {item.timer && (
                <p className="mt-3 text-center text-xs text-red-500">
                  {item.timer}
                </p>
              )}

              {/* Title */}
              <p className="mt-3 line-clamp-2 text-center text-sm text-gray-800">
                {item.title}
              </p>

              {/* Price */}
              <div className="mt-2 flex items-center justify-center gap-2">
                <span className="text-sm font-semibold text-gray-900">
                  ${item.price}
                </span>
                {item.oldPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    ${item.oldPrice}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HandPicked;
