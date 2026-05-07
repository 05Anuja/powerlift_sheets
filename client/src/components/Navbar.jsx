import React, { useState } from "react";
import { Link } from "react-router-dom";
import { User, ShoppingCart, Menu, X } from "lucide-react";
import CountryDropdown from "./CountryDropdown";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white shadow-md">
      
      {/* Top Bar */}
      <div className="relative flex items-center justify-between p-4">

        {/* Left - Hamburger (mobile only) */}
        <div className="md:hidden z-10">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:flex-1">
          <p className="text-xl md:text-3xl font-bold text-center md:text-left">
            PowerliftSheets
          </p>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4 z-10">

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link className="hover:text-gray-400" to="/">Home</Link>
            <Link className="hover:text-gray-400" to="/system">The System</Link>
            <Link className="hover:text-gray-400" to="/guide">Guide</Link>
            <Link className="hover:text-gray-400" to="/features">Features</Link>
            <Link className="hover:text-gray-400" to="/contact">Contact</Link>

            <CountryDropdown />
          </div>

          {/* Icons */}
          <Link to="/profile">
            <User size={20} />
          </Link>

          <Link to="/cart" className="relative">
            <ShoppingCart size={20} />
            <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full px-1">
              1
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 px-4 pb-4 bg-black border-t border-gray-800">

          <Link onClick={() => setMenuOpen(false)} to="/">Home</Link>
          <Link onClick={() => setMenuOpen(false)} to="/system">The System</Link>
          <Link onClick={() => setMenuOpen(false)} to="/guide">Guide</Link>
          <Link onClick={() => setMenuOpen(false)} to="/features">Features</Link>
          <Link onClick={() => setMenuOpen(false)} to="/contact">Contact</Link>

          <CountryDropdown />
        </div>
      )}
    </nav>
  );
};

export default Navbar;