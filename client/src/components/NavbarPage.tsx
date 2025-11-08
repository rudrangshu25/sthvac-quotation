"use client";

import React, { useEffect, useState, useRef } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

type NavItem = { href: string; label: string };
const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/service", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const NavbarPage: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCompact, setShowCompact] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const toggleMenu = () => setIsMobileMenuOpen((prev) => !prev);

  useEffect(() => {
    if (!heroRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowCompact(!entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section ref={heroRef} className="min-h-[2vh] md:min-h-[0vh] bg-white">
        <nav className="w-full" role="navigation">
          <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
            {/* Logo */}
            <Link href="/" aria-label="Home">
              <Image src="/logo8.png" alt="Logo" width={160} height={40} />
            </Link>

            {/* Contact Info (Desktop) */}
            <div className="hidden md:flex items-center space-x-10">
              <div className="flex items-center space-x-3 px-2">
                <div className="w-12 h-12 bg-[#272fcc] rounded-full flex items-center justify-center">
                  <FaMapMarkerAlt className="text-white" size={16} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    A 32 / 2 Rabindrapally Garia
                  </div>
                  <div className="text-sm text-gray-600">Visit Our Office</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 px-2">
                <div className="w-12 h-12 bg-[#272fcc] rounded-full flex items-center justify-center">
                  <FaEnvelope className="text-white" size={16} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    customersupport@sthvacservices.com
                  </div>
                  <div className="text-sm text-gray-600">Email Address</div>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-500"
            >
              <AiOutlineMenu size={24} />
            </button>
          </div>

          {/* Navigation Links (Desktop) */}
          <div className="hidden md:flex border-t border-gray-200 px-6">
            <div className="flex justify-between items-center max-w-7xl mx-auto w-full py-4">
              <div className="flex space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 text-md font-medium transition-all duration-200 ${
                      pathname === item.href
                        ? "text-blue-700 border-b-2 border-blue-700"
                        : "text-gray-800 hover:text-blue-700 hover:border-b-2 hover:border-blue-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>
      </section>

      {/* ====== Compact Fixed Navbar ====== */}
      <AnimatePresence>
        {showCompact && (
          <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-300 shadow-sm"
          >
            <div className="max-w-7xl mx-auto px-10 py-3 flex justify-between items-center">
              <Link href="/" aria-label="Home">
                <Image src="/logo8.png" alt="Logo" width={140} height={40} />
              </Link>

              {/* Centered Navigation Links */}
              <div className="hidden md:flex flex-1 justify-center space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-md font-medium transition-all ${
                      pathname === item.href
                        ? "text-blue-600 border-b-2 border-blue-600"
                        : "text-gray-700 hover:text-blue-500 hover:border-b-2 hover:border-blue-500"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                aria-label="Open menu"
                className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-500"
              >
                <AiOutlineMenu size={24} />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* ====== Mobile Sidebar ====== */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Sidebar Panel */}
            <motion.aside
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }} // 👈 No bounce, just smooth slide
              className="fixed top-0 left-0 h-full bg-white z-50 w-80 shadow-xl focus:outline-none"
              role="dialog"
              aria-modal="true"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <Link href="/" aria-label="Home">
                    <Image
                      src="/logo8.png"
                      alt="Logo"
                      width={100}
                      height={40}
                    />
                  </Link>
                  <button
                    onClick={toggleMenu}
                    aria-label="Close menu"
                    className="p-2 text-gray-600 hover:text-gray-900"
                  >
                    <AiOutlineClose size={24} />
                  </button>
                </div>

                <nav className="space-y-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-2 py-3 text-lg font-medium text-center ${
                        pathname === item.href
                          ? "text-blue-700 bg-blue-50 rounded-lg"
                          : "text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-300"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-8">
                  <Link
                    href="/"
                    className="block w-full text-center bg-[#272fcc] hover:bg-blue-800 text-white py-3 font-semibold transition-colors rounded-md"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Get A Quote
                  </Link>
                </div>
              </div>
            </motion.aside>

            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={toggleMenu}
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarPage;
