import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-6 max-w-7xl mx-auto">
      {/* 1. Logo */}
      <div className="text-2xl font-bold serif-font tracking-tight text-[#1A1A1A]">
        FreshCheck
      </div>

      {/* 2. Centered Links */}
      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-500">
        <Link to="/" className="text-black hover:text-[#F37021] transition-colors">Home</Link>
        <Link to="/" className="hover:text-[#F37021] transition-colors">How It Works</Link>
        <Link to="/" className="hover:text-[#F37021] transition-colors">Contact</Link>
      </div>

      {/* 3. Action Button */}
      <button className="bg-orange-100 text-[#F37021] px-6 py-2 rounded-full font-semibold text-sm hover:bg-[#F37021] hover:text-white transition-colors">
        Scan Now
      </button>
    </nav>
  );
};

export default Navbar;