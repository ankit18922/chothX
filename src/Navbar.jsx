import { useState } from "react";
import { Menu, X, ShoppingCart, Search } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-blue-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide">
          <span className="text-blue-900">Cloth</span>
          <span className="text-red-600">X</span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-700">
          <li className="hover:text-blue-900 cursor-pointer">Men</li>
          <li className="hover:text-blue-900 cursor-pointer">Women</li>
          <li className="hover:text-blue-900 cursor-pointer">New Arrivals</li>
          <li className="hover:text-red-600 cursor-pointer">Sale</li>
        </ul>

        {/* Right Actions */}
        <div className="hidden md:flex items-center space-x-5">
          
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search T-shirts..."
              className="pl-9 pr-3 py-1.5 text-sm border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
            <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
          </div>

          {/* Cart */}
          <button className="relative">
            <ShoppingCart className="text-gray-700 hover:text-blue-900" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              2
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4 text-sm font-medium text-gray-700">
          <p className="hover:text-blue-900 cursor-pointer">Men</p>
          <p className="hover:text-blue-900 cursor-pointer">Women</p>
          <p className="hover:text-blue-900 cursor-pointer">New Arrivals</p>
          <p className="hover:text-red-600 cursor-pointer">Sale</p>

          <div className="flex items-center gap-3 pt-2">
            <Search size={18} />
            <ShoppingCart size={18} />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
