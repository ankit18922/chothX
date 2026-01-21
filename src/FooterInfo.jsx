import {
  MapPin,
  Phone,
  Mail,
  Send,
} from "lucide-react";

const FooterInfo = () => {
  return (
    <section className="bg-blue-300 border-t">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Get Latest Updates */}
          <div>
            <h3 className="text-base font-semibold text-gray-900">
              Get Latest Updates
            </h3>
            <p className="mt-3 text-sm text-gray-500 leading-relaxed">
              Enter your email below to be the first to know about new
              collections and product launches.
            </p>

            <div className="mt-4 flex items-center border rounded-md overflow-hidden">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-2 text-sm outline-none"
              />
              <button className="bg-black px-4 py-2 text-white hover:bg-gray-800 transition">
                <Send size={16} />
              </button>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-base font-semibold text-gray-900">
              Contact us
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                <span>
                  Sector 22, Noida, Uttar Pradesh, India.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                +00 123-456-789
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                demo@example.com
              </li>
            </ul>
          </div>

          {/* Get to know Us */}
          <div>
            <h3 className="text-base font-semibold text-gray-900">
              Get to know Us
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {["About Us", "Term & Policy", "Careers", "News & Blog"].map(
                (item) => (
                  <li
                    key={item}
                    className="cursor-pointer hover:text-black transition"
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-base font-semibold text-gray-900">
              Information
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {["Help Center", "Feedback", "FAQs", "Size Guide"].map(
                (item) => (
                  <li
                    key={item}
                    className="cursor-pointer hover:text-black transition"
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FooterInfo;
