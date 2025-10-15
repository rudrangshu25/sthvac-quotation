"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const services = [
  { id: 1, title: "HVAC PROJECTS", href: "/service#hvac-projects" },
  { id: 2, title: "Chiller System Overhauling", href: "/service#chiller-overhauling" },
  { id: 3, title: "Spare Parts", href: "/service#spare-parts" },
  { id: 4, title: "Retrofit jobs", href: "/service#retrofit-jobs" },
  { id: 5, title: "Chiller Automation Systems", href: "/service#chiller-automation" },
  { id: 6, title: "Air conditioning materials", href: "/service#air-conditioning-materials" },
  { id: 7, title: "Comfort Cooling Solutions", href: "/service#comfort-cooling" },
  { id: 8, title: "Mechanical Ventilation", href: "/service#mechanical-ventilation" },
];

const ServiceDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="flex items-center px-3 py-2 text-md font-medium transition-all duration-200 text-gray-800 hover:text-blue-700 hover:border-b-2 hover:border-blue-700"
      >
        Services
        <ChevronDown className="ml-1 w-4 h-4" />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
          >
            <div className="py-2">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={service.href}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-700 transition-colors"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceDropdown;