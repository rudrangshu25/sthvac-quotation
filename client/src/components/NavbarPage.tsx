"use client";

import React, { useEffect, useState, useRef } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

type NavItem = {
  href?: string;
  label: string;
  children?: NavItem[];
};

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    label: "Services",
    children: [
      { href: "/service", label: "All Services" },
      {
        label: "View Service Details",
        children: [
          { href: "/service/air-conditioning", label: "Air Conditioning" },
          { href: "/service/chiller-piping", label: "Chiller Piping" },
          { href: "/service/duct-work", label: "Duct Work" },
          { href: "/service/hvac-installation", label: "HVAC Installation" },
          { href: "/service/hvac-maintenance-repair", label: "HVAC Maintenance & Repair" },
          { href: "/service/ventilation", label: "Ventilation" },
        ],
      },
    ],
  },
  { href: "/contact", label: "Contact" },
];

const NavbarPage: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCompact, setShowCompact] = useState(false);

  // State for mobile accordions
  const [expandedMobileItems, setExpandedMobileItems] = useState<string[]>([]);

  const heroRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const toggleMenu = () => setIsMobileMenuOpen((prev) => !prev);

  const toggleMobileItem = (label: string) => {
    setExpandedMobileItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  useEffect(() => {
    if (!heroRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowCompact(!entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Recursive component for Desktop Dropdown
  const DesktopNavItem = ({ item, depth = 0 }: { item: NavItem; depth?: number }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div
        className="relative group"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {item.href ? (
          <Link
            href={item.href}
            className={`px-3 py-2 text-md font-medium transition-all duration-200 flex items-center gap-1 ${pathname === item.href
              ? "text-blue-700 border-b-2 border-blue-700"
              : "text-gray-800 hover:text-blue-700 hover:border-b-2 hover:border-blue-700"
              }`}
          >
            {item.label}
            {hasChildren && <FiChevronDown size={16} />}
          </Link>
        ) : (
          <button
            className={`px-3 py-2 text-md font-medium transition-all duration-200 flex items-center gap-1 cursor-default ${"text-gray-800 hover:text-blue-700"
              }`}
          >
            {item.label}
            {hasChildren && (depth > 0 ? <FiChevronRight size={16} /> : <FiChevronDown size={16} />)}
          </button>
        )}

        {/* Dropdown Menu */}
        <AnimatePresence>
          {hasChildren && isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className={`absolute ${depth === 0 ? "top-full left-0" : "top-0 left-full"
                } w-64 bg-white shadow-lg border border-gray-100 rounded-md py-2 z-50`}
            >
              {item.children!.map((child, idx) => (
                <div key={idx} className="px-4 py-2 hover:bg-gray-50">
                  <DesktopNavItem item={child} depth={depth + 1} />
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // Recursive component for Mobile Accordion
  const MobileNavItem = ({ item, depth = 0 }: { item: NavItem; depth?: number }) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMobileItems.includes(item.label);

    return (
      <div className="w-full">
        {item.href && !hasChildren ? (
          <Link
            href={item.href}
            className={`block px-2 py-3 text-lg font-medium text-center ${pathname === item.href
              ? "text-blue-700 bg-blue-50 rounded-lg"
              : "text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-300"
              }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {item.label}
          </Link>
        ) : (
          <div className="flex flex-col items-center">
            {item.href ? (
              <Link
                href={item.href}
                className="block px-2 py-3 text-lg font-medium text-center text-gray-700 hover:text-blue-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ) : (
              <button
                onClick={() => toggleMobileItem(item.label)}
                className="flex items-center justify-center gap-2 px-2 py-3 text-lg font-medium text-gray-700 hover:text-blue-700 w-full"
              >
                {item.label}
                <motion.span
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiChevronDown size={20} />
                </motion.span>
              </button>
            )}

            <AnimatePresence>
              {hasChildren && isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden w-full bg-gray-50 rounded-lg"
                >
                  {item.children!.map((child, idx) => (
                    <div key={idx} className="pl-4 border-l-2 border-gray-200 ml-4 my-1">
                      <MobileNavItem item={child} depth={depth + 1} />
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    );
  };


  return (
    <>
      <section ref={heroRef} className="min-h-[2vh] md:min-h-[0vh] bg-white">
        <nav className="w-full" role="navigation">
          <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
            {/* Logo */}
            <Link
              href="/"
              aria-label="Home"
              className="flex items-center gap-3"
            >
              <Image src="/logo1.JPG" alt="Logo" width={60} height={40} />
              <div className="flex flex-col">
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-extrabold tracking-tight text-[#2643e9] hover:text-[#1e32b3] transition-colors duration-300 font-[family-name:var(--font-playfair)]">
                    S T
                  </span>
                  {/* space between S T and HVAC */}

                  <span className="text-3xl font-extrabold tracking-tight text-gray-900 font-[family-name:var(--font-playfair)]">
                    HVAC
                  </span>
                </div>
                <div className="text-sm font-semibold italic text-gray-600 -mt-1 tracking-wide font-[family-name:var(--font-lora)]">
                  Sales And Services
                </div>
                <div className="text-xs font-medium text-gray-500 -mt-0.5 tracking-widest uppercase font-[family-name:var(--font-raleway)]">
                  Breathe Easy... Live Easy...
                </div>
              </div>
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
                {navItems.map((item, idx) => (
                  <DesktopNavItem key={idx} item={item} />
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
              <Link
                href="/"
                aria-label="Home"
                className="flex items-center gap-2"
              >
                <Image src="/logo1.JPG" alt="Logo" width={60} height={40} />
                <div className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-extrabold tracking-tight text-[#2643e9] hover:text-[#1e32b3] transition-colors duration-300 font-[family-name:var(--font-playfair)]">
                      S T
                    </span>
                    <span className="text-2xl font-extrabold tracking-tight text-gray-900 font-[family-name:var(--font-playfair)]">
                      HVAC
                    </span>
                  </div>
                  <div className="text-xs font-semibold italic text-gray-600 -mt-1 tracking-wide font-[family-name:var(--font-lora)]">
                    Sales And Services
                  </div>
                  <div className="text-[10px] font-medium text-gray-500 -mt-0.5 tracking-widest uppercase font-[family-name:var(--font-raleway)]">
                    Breathe Easy... Live Easy...
                  </div>
                </div>
              </Link>

              {/* Centered Navigation Links */}
              <div className="hidden md:flex flex-1 justify-center space-x-8">
                {navItems.map((item, idx) => (
                  <DesktopNavItem key={idx} item={item} />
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
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 left-0 h-full bg-white z-50 w-80 shadow-xl focus:outline-none overflow-y-auto"
              role="dialog"
              aria-modal="true"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <Link
                    href="/"
                    aria-label="Home"
                    className="flex items-center gap-2"
                  >
                    <Image src="/logo1.JPG" alt="Logo" width={50} height={40} />
                    <div className="flex flex-col">
                      <div className="flex items-center gap-3">
                        <span className="text-xl font-extrabold tracking-tight text-[#2643e9] font-[family-name:var(--font-playfair)]">
                          S T
                        </span>
                        <span className="text-xl font-extrabold tracking-tight text-gray-900 font-[family-name:var(--font-playfair)]">
                          HVAC
                        </span>
                      </div>
                      <div className="text-xs font-semibold italic text-gray-600 -mt-1 tracking-wide font-[family-name:var(--font-lora)]">
                        Sales And Services
                      </div>
                      <div className="text-[10px] font-medium text-gray-500 -mt-0.5 tracking-widest uppercase font-[family-name:var(--font-raleway)]">
                        Breathe Easy... Live Easy...
                      </div>
                    </div>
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
                  {navItems.map((item, idx) => (
                    <MobileNavItem key={idx} item={item} />
                  ))}
                </nav>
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
