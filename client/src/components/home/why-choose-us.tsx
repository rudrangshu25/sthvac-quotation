"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react"; 

export function WhyChooseUsSection() {
  const reasons = [
    "We understand the importance of breakdown recovery lead time to our customers.",
    "Our unique internal system, together with our dedicated manpower, ensures that we deliver on time every time — We Won't Be Beaten.",
    "Our unique 'ST HVAC Maintenance' method is the quickest and safest process around, drastically reducing breakdown time and maintenance costs.",
    "Our rates are very competitive with a no-compromise attitude as far as quality is concerned.",
  ];

  return (
    <section className="py-16 lg:py-36 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="absolute -bottom-10 -right-0 w-[88%] h-[94%] bg-[#19dcca] rounded-xl"></div>

            {/* Image in front */}
            <div className="relative rounded-xl h-[500px] lg:h-[600px] w-11/12 overflow-hidden shadow-xl z-10">
              <Image
                src="/gallery4.jpg"
                alt="Professional HVAC Worker"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Header */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Why You Will <span className="text-blue-600">Choose</span> Us?
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                We are committed to providing our customers with the best
                possible service.
              </p>
            </div>

            {/* Bullet Points */}
            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 mt-0.5 text-blue-600">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <p className="text-gray-600 leading-relaxed">{reason}</p>
                </motion.div>
              ))}
            </div>

            {/* About Us Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="pt-4"
            >
              <Link
                href="/about"
                className="inline-block px-8 py-3 border-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                About Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
