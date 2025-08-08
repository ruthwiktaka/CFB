'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Heart, Shield } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/faqs', label: 'FAQs' },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-10 w-10 text-red-600" />
              <span className="text-4xl font-extrabold text-gray-800">Call for Blood</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-red-600 hover:bg-red-50 px-6 py-3 rounded-lg text-xl font-bold transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
            
            {/* Auth Links */}
            <div className="flex items-center space-x-3 ml-6">
              <Link
                href="/auth/login"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-xl font-bold transition-all duration-200 shadow-sm"
              >
                Login
              </Link>
              <Link
                href="/admin-login"
                className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-lg transition-all duration-200 flex items-center shadow-sm"
                title="Admin Login"
              >
                <Shield className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-red-600 focus:outline-none focus:text-red-600"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-4 pt-4 pb-4 space-y-2 bg-white border-t border-gray-100">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 hover:text-red-600 hover:bg-red-50 block px-6 py-4 rounded-lg text-2xl font-bold transition-all duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Mobile Auth Links */}
              <div className="border-t border-gray-100 pt-4 mt-4 space-y-3">
                <Link
                  href="/auth/login"
                  className="bg-red-600 hover:bg-red-700 text-white block px-6 py-4 rounded-lg text-2xl font-bold transition-all duration-200 text-center shadow-sm"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/admin-login"
                  className="bg-orange-500 hover:bg-orange-600 text-white block px-6 py-4 rounded-lg text-2xl font-bold transition-all duration-200 text-center flex items-center justify-center space-x-2 shadow-sm"
                  onClick={() => setIsOpen(false)}
                >
                  <Shield className="h-6 w-6" />
                  <span>Admin Login</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;