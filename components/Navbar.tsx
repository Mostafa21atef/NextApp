"use client";

import { useState } from "react";
import { FiHome, FiGrid, FiInfo, FiPhone, FiHelpCircle, FiUser, FiHeart, FiMenu, FiX ,FiBell, FiShoppingBag} from "react-icons/fi";
import logo from '@/public/img/logo.png'
import Image from "next/image";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", icon: <FiHome /> },
    { name: "Our Category", icon: <FiGrid /> },
    { name: "About Us", icon: <FiInfo /> },
    { name: "Contact Us", icon: <FiPhone /> },
    { name: "FAQS", icon: <FiHelpCircle /> },
  ];

  const rightIcons = [
    { icon: <FiShoppingBag />, name: "Cart" },
    { icon: <FiBell />, name: "Bill" },
    { icon: <FiHeart />, name: "Favorites" },
  ];

  return (
    <nav className="bg-white shadow-md w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Left side */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div className="text-2xl font-bold text-indigo-600 cursor-pointer">
             <Image src={logo} alt="Logo" width={50} height={50}/>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6">
              {links.map((link) => (
                <div key={link.name} className="flex items-center gap-1 cursor-pointer text-gray-400 hover:text-black transition-colors">
                  {link.icon}
                  <span className="text-gray-400 font-medium hover:text-black">{link.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
          

            {/* Other Icons */}
            {rightIcons.map((item) => (
              <div key={item.name} className="text-gray-700 text-xl cursor-pointer hover:text-indigo-600 transition-colors">
                {item.icon}
              </div>
            ))}
            {/* Language */}
            <span className="text-gray-700 font-medium cursor-pointer">EN</span>

            {/* User Icon */}
            <FiUser className="text-gray-700 text-xl cursor-pointer" />
            {/* Mobile Menu Button */}
            <div className="md:hidden ml-2">
              <button onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <FiX className="text-2xl text-gray-700" /> : <FiMenu className="text-2xl text-gray-700" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-inner px-4 py-2">
          {links.map((link) => (
            <div key={link.name} className="flex items-center gap-2 py-2 border-b border-gray-200 cursor-pointer hover:text-indigo-600 transition-colors">
              {link.icon}
              <span className="text-gray-700 font-medium">{link.name}</span>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
