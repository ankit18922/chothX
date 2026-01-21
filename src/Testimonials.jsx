import React from "react";

const testimonials = [
  {
    quote:
      "Absolutely love this piece! Stylish, comfortable, and great quality. Definitely for fashionable essentials!",
    name: "Felicity Q.",
    role: "Walk Kit",
    img: "/user1.jpg",
  },
  {
    quote:
      "Perfect fit and trend design. I’m thrilled with this purchase—highly recommend for any wardrobe!",
    name: "Stevin Josh.",
    role: "Designer",
    img: "/user2.jpg",
  },
  {
    quote:
      "Exceptional quality! This piece is a must to have—fits perfectly and looks stunning for occasions!",
    name: "Rhodes Jhon.",
    role: "Developer",
    img: "/user3.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 items-center">

          {/* Left Content */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-semibold text-gray-900">
              Customers Love
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Experience What Our Customers Love – Exceptional Quality,
              Trendy Styles, and Unbeatable Satisfaction Every Time!
            </p>

            <button className="mt-6 rounded bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition">
              Read More
            </button>
          </div>

          {/* Testimonials */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="rounded-lg bg-gray-50 p-6 shadow-sm"
              >
                <p className="text-sm text-gray-600 leading-relaxed">
                  “{item.quote}”
                </p>

                <div className="mt-6 flex items-center gap-4">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      - {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
