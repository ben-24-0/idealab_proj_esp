import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-black/90 backdrop-blur-sm fixed w-full z-50 border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="text-white font-bold text-2xl">
              <span className="text-blue-400">IDEA</span>
              <span className="text-blue-400">Lab</span>
              <span className=""> FISAT</span>
            </Link>
          </div>

          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`transition-colors duration-200 font-medium ${
                isActive("/")
                  ? "text-yellow-400"
                  : "text-gray-300 hover:text-yellow-400"
              }`}
            >
              Home
            </Link>
            <Link
              to="/faculties"
              className={`transition-colors duration-200 font-medium ${
                isActive("/faculties")
                  ? "text-red-400"
                  : "text-gray-300 hover:text-red-400"
              }`}
            >
              Team
            </Link>
            <a
              href="/#lab-status"
              onClick={(e) => {
                if (location.pathname === "/") {
                  e.preventDefault();
                  document.getElementById("lab-status")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }
              }}
              className="text-gray-300 hover:text-purple-400 transition-colors duration-200 font-medium"
            >
              Lab Status
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 font-medium"
            >
              Contact
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-yellow-400"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                className={`block px-3 py-2 transition-colors duration-200 ${
                  isActive("/")
                    ? "text-yellow-400"
                    : "text-gray-300 hover:text-yellow-400"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/faculties"
                className={`block px-3 py-2 transition-colors duration-200 ${
                  isActive("/faculties")
                    ? "text-red-400"
                    : "text-gray-300 hover:text-red-400"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Team
              </Link>
              <a
                href="/#lab-status"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (location.pathname === "/") {
                    e.preventDefault();
                    document.getElementById("lab-status")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }
                }}
                className="block px-3 py-2 text-gray-300 hover:text-purple-400"
              >
                Lab Status
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-gray-300 hover:text-yellow-400"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
