"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {" "}
        {/* increased vertical padding */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {" "}
          {/* more spacing between columns */}
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h1 className="text-3xl font-bold mb-6">
              S T HVAC SALES & SERVICES
            </h1>
            <p className="text-gray-700 mb-8 leading-relaxed">
              Your trusted partner for all HVAC needs. We provide professional
              installation, maintenance, and repair services for residential and
              commercial properties.
            </p>

            {/* Facebook */}
            <div className="flex space-x-4">
              <h1 className="text-3xl font-bold mb-6">Follow Us On:</h1>
              <a
                href="#"
                className="w-10 h-10 bg-blue-600 hover:bg-blue-500 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-md"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
          {/* Quick Links */}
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
                    className="text-black hover:text-blue-500 transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6">Our Services</h4>
            <ul className="space-y-3 text-gray-700">
              {[
                "HVAC Installation",
                "Maintenance & Repair",
                "Air Conditioning",
                "Heating Systems",
                "Ventilation",
                "Ductwork",
              ].map((service, i) => (
                <li
                  key={i}
                  className="hover:text-blue-500 cursor-pointer transition-colors duration-300"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6">Contact Info</h4>
            <div className="space-y-4 text-gray-700">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <span className="leading-relaxed">
                  A 32 / 2 Rabindrapally Garia, Kolkata - 700096
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <span>8240792802 / 9903735840</span>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <span className="break-all">sthvacsalesservices@gmail.com</span>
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
                href="#"
                className="text-gray-500 hover:text-blue-500 text-sm transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-blue-500 text-sm transition-colors duration-300"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-blue-500 text-sm transition-colors duration-300"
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
