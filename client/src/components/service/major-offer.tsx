"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const MajorOffer = () => {
  const offers = [
    {
      id: 1,
      image: "/HVAC-systems.jpg",
      title: "HVAC Installation",
      description:
        "Professional HVAC installation services delivering optimal comfort and energy efficiency for your space.",
      link: "/service/hvac-installation"
    },
    {
      id: 2,
      image: "/chillers.jpg",
      title: "HVAC Maintenance & Repair",
      description:
        "Comprehensive maintenance and repair services to keep your HVAC systems running efficiently year-round.",
      link: "/service/hvac-maintenance-repair"
    },
    {
      id: 3,
      image: "/repair.png",
      title: "Air Conditioning Services",
      description:
        "Complete air conditioning solutions for residential, commercial, and industrial spaces with expert installation and maintenance.",
      link: "/service/air-conditioning"
    },
    {
      id: 4,
      image: "/air-conditioner.jpg",
      title: "Ventilation Services",
      description:
        "Expert ventilation solutions for enhanced indoor air quality and optimal airflow in any facility.",
      link: "/service/ventilation"
    },
    {
      id: 5,
      image: "/hvac2.jpg",
      title: "Duct Work Services",
      description:
        "Professional ductwork solutions ensuring efficient airflow and temperature control for your HVAC systems.",
      link: "/service/duct-work"
    },
    {
      id: 6,
      image: "/building-flush.jpg",
      title: "Chiller Piping Work",
      description:
        "Complete chiller piping solutions ensuring efficient water circulation and optimal cooling performance.",
      link: "/service/chiller-piping"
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
    <section className="py-2 lg:py-16 bg-gradient-to-b from-gray-50 to-white overflow-visible">
      <div className="w-full max-w-[80rem] mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 relative inline-block">
            Our <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg mt-6">
            Comprehensive HVAC solutions for your comfort and efficiency
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {offers.map((offer) => (
            <motion.div
              key={offer.id}
              variants={itemVariants}
              className="group relative bg-white rounded-2xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300"
              style={{
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
              }}
            >
              {/* Image Container */}
              <div className="relative h-52 w-full">
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content Container */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {offer.title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-2 text-sm">
                  {offer.description}
                </p>
                
                {/* Learn More Link */}
                <Link 
                  href={offer.link}
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-300 group/link"
                >
                  <span className="font-medium">Learn More</span>
                  <div className="ml-2 transform translate-x-0 group-hover/link:translate-x-1 transition-transform duration-300">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="h-5 w-5" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M13 7l5 5-5 5M6 7l5 5-5 5" 
                      />
                    </svg>
                  </div>
                </Link>

                {/* Border Accent */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MajorOffer;
