"use client";

import React from "react";
import Image from "next/image";

const Client = () => {
  const clientImages = Array.from(
    { length: 29 },
    (_, i) => `client${i + 1}.jpg`
  );

  const duplicatedImages = [...clientImages, ...clientImages];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Clients</h2>
          <p className="text-lg text-gray-600">
            Trusted by leading companies and organizations
          </p>
        </div>

        <div className="space-y-8 overflow-hidden">
          {/* Top Row */}
          <div className="relative flex overflow-hidden">
            <div className="flex animate-marquee-left">
              {duplicatedImages.map((image, index) => (
                <div
                  key={`top-${index}`}
                  className="flex-shrink-0 w-48 h-28 mx-4 rounded-2xl bg-gray-100 shadow-sm flex items-center justify-center transition-transform hover:scale-105"
                >
                  <div className="relative w-32 h-16">
                    <Image
                      src={`/${image}`}
                      alt={`Client ${(index % clientImages.length) + 1}`}
                      fill
                      className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row */}
          <div className="relative flex overflow-hidden">
            <div className="flex animate-marquee-right">
              {duplicatedImages.map((image, index) => (
                <div
                  key={`bottom-${index}`}
                  className="flex-shrink-0 w-48 h-28 mx-4 rounded-2xl bg-gray-100 shadow-sm flex items-center justify-center transition-transform hover:scale-105"
                >
                  <div className="relative w-32 h-16">
                    <Image
                      src={`/${image}`}
                      alt={`Client ${(index % clientImages.length) + 1}`}
                      fill
                      className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Client;
