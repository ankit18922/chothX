import React from "react";

const Hero = () => {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      {/* Background Image */}
      <img
        src="public\img1.jpg"
        alt="Fashion Banner"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="px-6 md:px-16 max-w-xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Found: Your Favorite <br /> Fall Outfit
          </h1>

          <p className="mt-4 text-sm md:text-base text-gray-200">
            Elevate Your Style with Timeless Fashion, Trendy Designs, and
            Unmatched Quality for Every Occasion.
          </p>

          <button className="mt-6 inline-block rounded bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-gray-200 transition">
            Shop Now
          </button>
        </div>
      </div>

      {/* Left Arrow */}
      <button className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/70 text-black flex items-center justify-center hover:bg-white">
        ❮
      </button>

      {/* Right Arrow */}
      <button className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/70 text-black flex items-center justify-center hover:bg-white">
        ❯
      </button>
    </section>
  );
};

export default Hero;
