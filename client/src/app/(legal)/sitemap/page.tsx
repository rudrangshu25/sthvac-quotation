"use client";

import React from "react";
import Link from "next/link";

const SitemapPage = () => {
  const sitemapData = [
    {
      title: "Main Pages",
      links: [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Services", href: "/service" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { name: "Air Conditioning", href: "/service/air-conditioning" },
        { name: "Chiller Piping", href: "/service/chiller-piping" },
        { name: "Duct Work", href: "/service/duct-work" },
        { name: "HVAC Installation", href: "/service/hvac-installation" },
        { name: "HVAC Maintenance & Repair", href: "/service/hvac-maintenance-repair" },
        { name: "Ventilation", href: "/service/ventilation" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Terms of Service", href: "/terms-of-service" },
        { name: "Sitemap", href: "/sitemap" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom section-padding">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-responsive-xl font-bold text-gray-900 mb-4">
              Sitemap
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Navigate through all the pages and sections of our website.
            </p>
          </div>

          {/* Sitemap Content */}
          <div className="bg-white rounded-2xl shadow-custom p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sitemapData.map((section, index) => (
                <div key={index} className="animate-fadeIn" style={{ animationDelay: `${index * 100}ms` }}>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h2>
                  <ul className="space-y-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link
                          href={link.href}
                          className="text-blue-600 hover:text-blue-800 transition-colors duration-200 hover:underline"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SitemapPage;