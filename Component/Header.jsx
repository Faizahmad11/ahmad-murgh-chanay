"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const Header = () => {
  const headerRef = useRef(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      {
        opacity: 0,
        y: -50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      }
    );
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a
            href="#home"
            className="text-2xl lg:text-3xl font-bold tracking-wider uppercase"
          >
            Ahmad Murgh{" "}
            <span className="text-orange-500">Chanay</span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white hover:text-orange-500 transition-all duration-300 font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Book Now Button */}
          <a
            href="#contact"
            className="hidden md:flex px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all duration-300"
          >
            Book Table
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden flex flex-col gap-1"
          >
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden py-5 border-t border-white/10">
            <ul className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenu(false)}
                    className="block text-white hover:text-orange-500 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              <a
                href="#contact"
                className="bg-orange-500 text-center py-3 rounded-lg font-semibold"
              >
                Book Table
              </a>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;