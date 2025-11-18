"use client";

import React from "react";
import Link from "next/link";
// Import all icons from the react-icons library for consistency
import {
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-zinc-100 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20">
          {/* Column 1: Company Info & Social */}
          <div className="lg:col-span-1">
            {" "}
            {/* Fixed typo here */}
            <div>
              <h1 className="text-2xl font-bold mb-6">
                S T HVAC SALES AND SERVICES
              </h1>
              <p className="text-gray-700 leading-relaxed">
                Your trusted partner for all HVAC needs. 
              </p>
            </div>
            <div className="mt-8">
              <h4 className="text-xl font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                {/* Facebook */}
                <a
                  href="#"
                  className="w-10 h-10 bg-blue-600 hover:bg-blue-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-md"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="w-5 h-5 text-white" />
                </a>
                {/* Instagram */}
                <a
                  href="#"
                  className="w-10 h-10 bg-pink-500 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-md"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-5 h-5 text-white" />
                </a>
                {/* Twitter */}
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-md"
                  aria-label="Twitter"
                >
                  <FaXTwitter className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", link: "/" },
                { name: "About Us", link: "/about" },
                { name: "Services", link: "/service" },
                { name: "Contact", link: "/contact" },
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    href={item.link}
                    className="inline-block text-black hover:text-blue-500 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-xl font-bold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {[
                { name: "HVAC Projects", link: "/service#hvac-projects" },
                { name: "Chiller System Overhauling", link: "/service#chiller-overhauling" },
                { name: "Spare Parts", link: "/service#spare-parts" },
                { name: "Retrofit Jobs", link: "/service#retrofit-jobs" },
                { name: "Chiller Automation Systems", link: "/service#chiller-automation" },
                { name: "Air Conditioning Materials", link: "/service#air-conditioning-materials" },
                { name: "Comfort Cooling Solutions", link: "/service#comfort-cooling" },
                { name: "Mechanical Ventilation", link: "/service#mechanical-ventilation" },
              ].map((item, i) => (
                <li key={i}>
                  <Link

                    href={item.link}
                    className="inline-block text-black hover:text-blue-500 transition-all duration-300 hover:-translate-y-0.5"
                  >   
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* Column 4: Contact Info - UPDATED ICONS */}
          <div>
            <h4 className="text-xl font-bold mb-6">Contact Info</h4>
            <div className="space-y-4 text-gray-700">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <FaMapMarkerAlt className="w-5 h-5 text-white" />
                </div>
                <span className="leading-relaxed">
                  A 32 / 2 Rabindrapally Garia, Kolkata - 700096
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <FaPhoneAlt className="w-5 h-5 text-white" />
                </div>
                <span>8240792802 / 9903735840</span>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <FaEnvelope className="w-5 h-5 text-white" />
                </div>
                <span className="hover:underline">sthvacsalesservices@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-300 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2025 ST HVAC Solutions. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="/privacy-policy"
                className="inline-block text-gray-500 hover:text-blue-500 text-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-of-service"
                className="inline-block text-gray-500 hover:text-blue-500 text-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                Terms of Service
              </a>
              <a
                href="/sitemap"
                className="inline-block text-gray-500 hover:text-blue-500 text-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
