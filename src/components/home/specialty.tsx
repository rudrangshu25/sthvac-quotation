"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export function SpecialtySection() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      {/* ✅ Background Image (fixed within this section only) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0">
          <Image
            src="/about1.jpg"
            alt="HVAC Background"
            fill
            priority
            className="object-cover object-center"
            quality={100}
            style={{
              backgroundAttachment: "fixed", // behaves like CSS bg-fixed
            }}
          />
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 via-gray-900/90 to-blue-900/95"></div>
        </div>
      </div>

      {/* ✅ Foreground Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-blue-400">Specialty</span> Within
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto">
            Delivering excellence in HVAC solutions with trained professionals
            and rapid response times
          </p>
        </motion.div>

        {/* Paragraph Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-blue-300/40">
            <p className="text-white text-lg leading-relaxed mb-6">
              Our all locations are staffed by trained and well-equipped
              personnel. Rapid response and speedy results can be counted on.
              Easy access is further enhanced through Service Solutions
              Providers, minimizing down-time and ensuring quick satisfaction.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
