"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function SpecialtySection() {
  {/* List of Indian cities we service */}
  const cities = [
    "Ahmedabad","Bengaluru","Chennai","Delhi",
    "Hyderabad","Kolkata","Mumbai","Pune",
  ];

  // chunk the cities into 4 columns for display
  const columns = [[], [], [], []] as string[][];
  cities.forEach((c, i) => columns[i % 4].push(c));

  return (
    <section className="relative py-16 lg:py-28 overflow-hidden">
      {/* Map background from public/map.png */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/map.png"
          alt="Service area map"
          fill
          priority
          className="object-contain object-center opacity-30 pointer-events-none"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/10 to-white/20"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: Heading */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="pt-8 lg:pt-16"
          >
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-4">
              Our Service Areas
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Where Can We <br /> Service You?
            </h2>
            <p className="mt-6 text-gray-700 max-w-lg">
              We provide HVAC installation, maintenance and repair services across a wide range of cities. See if we service your area below.
            </p>
          </motion.div>

          {/* Right: City columns */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="pt-8 lg:pt-20"
          >
            <div className="bg-transparent backdrop-blur-sm  p-6 lg:p-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm md:text-lg font-normal text-[#051D3E]">
                {columns.map((col, idx) => (
                  <ul key={idx} className="space-y-6">
                    {col.map((city) => (
                      <li key={city} className="hover:text-blue-600 transition-colors">
                        {city}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
