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
        "We offer fully serviced IT support which gives our clients the foundations they need to be most productive.",
    },
    {
      id: 2,
      icon: Settings,
      title: "Chiller System Overhauling",
      description:
        "We pair the right technology solutions to your business needs.",
    },
    {
      id: 3,
      icon: Shield,
      title: "Spare Parts",
      description:
        "Our top priority is implementing technology solutions that address cybersecurity risks.",
    },
    {
      id: 4,
      icon: Cloud,
      title: "Retrofit jobs",
      description:
        "Cloud adoption is growing globally. We ensure your solution is reliable, scalable, and cost-efficient.",
    },
    {
      id: 5,
      icon: Network,
      title: "Chiller Automation Systems",
      description:
        "We design and manage secure, high-performance networks to ensure  connectivity.",
    },
    {
      id: 6,
      icon: Wrench,
      title: "Air conditioning materials",
      description:
        "Keep systems running smoothly with maintenance and  monitoring services.",
    },
    {
      id: 7,
      icon: Server,
      title: "Comfort Cooling Solutions",
      description:
        "We provide reliable server and data center management to maximize uptime and performance.",
    },
    {
      id: 8,
      icon: Code,
      title: "Mechanical Ventilation",
      description:
        "Custom software solutions tailored to your business workflow for better productivity and automation.",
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
            Our <span className="text-blue-600">Other Major Offerings</span>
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

                {/* Read More Button */}
                <button className="bg-blue-600 text-white px-5 py-2 rounded-md font-medium hover:bg-white hover:text-blue-600 transition-all">
                  Read More
                </button>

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
