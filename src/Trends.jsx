import React from "react";

const trends = [
  {
    title: "Aesthetic",
    img: "public/t1.jpg",
  },
  {
    title: "Printed",
    img: "public/t2.webp",
  },
  {
    title: "casual",
    img: "public/t3.jpg",
  },
];

const Trends = () => {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          
          {/* Left Content */}
          <div className="lg:col-span-1 flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Trends of the Season
            </h2>

            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              A never-ending rush, trendy combinations, cool steps.
              Check out the indispensable pieces of urban style.
            </p>

            <button className="mt-6 w-fit rounded bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition">
              Discover
            </button>
          </div>

          {/* Image Cards */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {trends.map((item, index) => (
              <div
                key={index}
                className="group relative h-[380px] overflow-hidden rounded-lg"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Button Overlay */}
                <div className="absolute inset-0 flex items-end justify-center pb-6">
                  <button className="rounded bg-white px-5 py-2 text-sm font-medium text-black shadow hover:bg-gray-100 transition">
                    {item.title}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Trends;
