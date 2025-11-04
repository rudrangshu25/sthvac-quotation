"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Shield,
  Cloud,
  Wrench,
  Network,
  Settings,
  Server,
  Code,
} from "lucide-react";

const MajorOffer = () => {
  const offers = [
    {
      id: 1,
      icon: Cpu,
      title: "HVAC PROJECTS",
      description:
        "We deliver end-to-end HVAC projects tailored to your specific needs and requirements.",
    },
    {
      id: 2,
      icon: Settings,
      title: "Chiller System Overhauling",
      description:
        "Our team specializes in comprehensive chiller system overhauls to enhance performance and efficiency.",
    },
    {
      id: 3,
      icon: Shield,
      title: "Spare Parts",
      description:
        "We provide high-quality spare parts to ensure the longevity and reliability of your HVAC systems.",
    },
    {
      id: 4,
      icon: Cloud,
      title: "Retrofit jobs",
      description:
        "Upgrade and modernize your existing HVAC systems with our expert retrofit services.",
    },
    {
      id: 5,
      icon: Network,
      title: "Chiller Automation Systems",
      description:
        "Optimize your chiller operations with our advanced automation solutions.",
    },
    {
      id: 6,
      icon: Wrench,
      title: "Air conditioning materials",
      description:
        "We supply a wide range of air conditioning materials to meet all your installation and maintenance needs.",
    },
    {
      id: 7,
      icon: Server,
      title: "Comfort Cooling Solutions",
      description:
        "Tailored cooling solutions designed to provide optimal comfort in any environment.",
    },
    {
      id: 8,
      icon: Code,
      title: "Mechanical Ventilation",
      description:
        "Efficient mechanical ventilation systems to ensure fresh air circulation and improved indoor air quality.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-20 bg-white overflow-visible">
      <div className="w-full max-w-[80rem] mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Explore our range of technology services designed to enhance
            productivity and business efficiency.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center"
        >
          {offers.map((offer) => {
            const IconComponent = offer.icon;
            return (
              <motion.div
                key={offer.id}
                variants={itemVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.3 },
                }}
                className="group relative bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-8 text-center w-full max-w-[18rem] h-[22rem] flex flex-col justify-between"
              >
                {/* Icon */}
                <div>
                  <div className="flex justify-center mb-6">
                    <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center group-hover:bg-blue-100 transition-all duration-300">
                      <IconComponent className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-white transition-colors duration-300">
                    {offer.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 group-hover:text-gray-200 transition-colors duration-300">
                    {offer.description}
                  </p>
                </div>


                {/* Hover Background */}
                <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300 -z-10"></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default MajorOffer;
