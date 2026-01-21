import React from "react";

const LatestTrends = () => {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-center">
          
          {/* Left Image Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Card 1 */}
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  src="public/t9.jpg"
                  alt="Elegant Fashion"
                  className="h-[420px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-center text-base font-medium text-gray-900">
                Perfect Match for Elegant Fashion
              </h3>
              <p className="mt-1 text-center text-xs text-gray-500 cursor-pointer hover:underline">
                Shop Collection
              </p>
            </div>

            {/* Card 2 */}
            <div className="group">
              <div className="overflow-hidden rounded-lg">
                <img
                  src="public/t10.jpg"
                  alt="Trendy Lifestyle"
                  className="h-[420px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-center text-base font-medium text-gray-900">
                Trendy Lifestyle Collection
              </h3>
              <p className="mt-1 text-center text-xs text-gray-500 cursor-pointer hover:underline">
                Shop Collection
              </p>
            </div>

          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-center lg:pl-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Shop The Latest Trends
            </h2>

            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Stay ahead of the curve with our curated collection of the
              latest fashion trends. Shop now for fresh styles and
              must-have pieces!
            </p>

            <button className="mt-6 w-fit rounded bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition">
              Shop Now
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LatestTrends;
