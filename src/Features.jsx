import React from "react";
import {
  Truck,
  Package,
  Headphones,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: <Truck className="h-7 w-7" />,
    title: "Free Shipping",
    desc: "On order over $100",
  },
  {
    icon: <Package className="h-7 w-7" />,
    title: "Flexible & Easy Return",
    desc: "Return within 14 days",
  },
  {
    icon: <Headphones className="h-7 w-7" />,
    title: "24/7 Support Services",
    desc: "Any Time Customer Support",
  },
  {
    icon: <ShieldCheck className="h-7 w-7" />,
    title: "Secure Payment",
    desc: "100% Fast & Secure Payment",
  },
];

const Features = () => {
  return (
    <section className="border-t border-b bg-white">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 text-center sm:text-left"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border">
                {item.icon}
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
