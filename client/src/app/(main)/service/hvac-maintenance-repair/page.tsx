"use client";

import React from "react";
import { motion } from "framer-motion";

const HVACMaintenanceRepairPage = () => {
  const maintenanceServices = [
    {
      number: "01",
      title: "Preventive Maintenance",
      details: [
        "Scheduled inspections and servicing of HVAC systems to avoid equipment failure",
        "Cleaning of filters, coils, drain lines, and blower components for efficient airflow",
        "Checking refrigerant levels, thermostats, electrical connections, and control systems",
      ],
    },
    {
      number: "02",
      title: "Performance Optimization",
      details: [
        "Calibration of system settings for optimal cooling/heating efficiency",
        "Lubrication of moving parts to minimize wear and energy consumption",
        "Air balancing to ensure uniform temperature and proper ventilation across all areas",
      ],
    },
    {
      number: "03",
      title: "Comprehensive System Inspection",
      details: [
        "Detailed inspection of compressors, condensers, evaporators, AHUs, ductwork, and safety controls",
        "Identification of potential issues before they lead to major breakdowns",
        "Documentation of system condition and recommendation of corrective actions",
      ],
    },
  ];

  const repairServices = [
    {
      number: "04",
      title: "Emergency Breakdown Repair",
      details: [
        "24/7 trouble response for system failures or unexpected malfunctions",
        "Quick diagnosis and repair of electrical faults, gas leaks, compressor failures, thermostat issues, and more",
      ],
    },
    {
      number: "05",
      title: "Component Repair and Replacement",
      details: [
        "Repair or replacement of worn-out parts such as motors, fans, sensors, belts, filters, valves, and control boards",
        "Use of genuine spares and manufacturer-recommended parts to ensure reliability and long-term performance",
      ],
    },
    {
      number: "06",
      title: "Refrigerant Leak Detection & Charging",
      details: [
        "Detection and sealing of refrigerant leaks",
        "Evacuation, vacuuming, and proper gas charging as per system requirements",
      ],
    },
  ];

  const whyChooseUs = [
    "Qualified and certified HVAC technicians",
    "Affordable Annual Maintenance Contracts (AMC)",
    "Fast response time and professional service",
    "Use of high-quality tools, diagnostics, and parts",
    "Compliance with safety standards and manufacturer specifications",
    "Detailed service reports and customer feedback support",
  ];

  const valueAddedServices = [
    "System retrofitting and energy efficiency upgrades",
    "Indoor air quality testing and duct cleaning",
    "BMS & smart control system integration",
    "Training and operational guidance for in-house staff",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background Image */}
      <div className="relative h-auto min-h-[400px] md:h-[60vh] md:min-h-[500px] flex items-center justify-center overflow-hidden py-20 md:py-0">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/repair.png')" }}
        />

        {/* White Overlay */}
        <div className="absolute inset-0 bg-white/80" />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-normal mb-6 md:mb-8 text-gray-900 leading-tight">
            HVAC Maintenance & Repair Services
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            At S T HVAC, we provide comprehensive HVAC maintenance and repair services to ensure your heating,
            ventilation, and air conditioning systems operate efficiently, safely, and reliably
            throughout the year. Our expert technicians help extend the life of your equipment,
            reduce energy costs, prevent unexpected breakdowns, and create a comfortable indoor environment.
          </p>
        </motion.div>
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Maintenance Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center">Maintenance Services</h2>
          <div className="grid gap-8 md:gap-12 md:grid-cols-2 lg:grid-cols-3">
            {maintenanceServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 md:p-8 hover:shadow-lg transition-all duration-300 border border-gray-100 md:border-none"
              >
                {/* Number */}
                <div className="text-5xl md:text-7xl font-serif font-light text-blue-300 mb-6 md:mb-8">
                  {service.number}
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-serif font-normal text-gray-900 mb-4 md:mb-6 leading-tight">
                  {service.title}
                </h3>

                {/* Details */}
                <ul className="space-y-3 md:space-y-4">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-600 flex items-start text-base md:text-lg leading-relaxed">
                      <span className="mr-3 text-gray-400 mt-1">•</span>
                      <span className="text-gray-500">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Repair Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center">Repair Services</h2>
          <div className="grid gap-8 md:gap-12 md:grid-cols-2 lg:grid-cols-3">
            {repairServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index + 3) * 0.1 }}
                className="bg-white rounded-lg p-6 md:p-8 hover:shadow-lg transition-all duration-300 border border-gray-100 md:border-none"
              >
                {/* Number */}
                <div className="text-5xl md:text-7xl font-serif font-light text-gray-200 mb-6 md:mb-8">
                  {service.number}
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-serif font-normal text-gray-900 mb-4 md:mb-6 leading-tight">
                  {service.title}
                </h3>

                {/* Details */}
                <ul className="space-y-3 md:space-y-4">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-600 flex items-start text-sm leading-relaxed">
                      <span className="mr-3 text-gray-400 mt-1">•</span>
                      <span className="text-gray-500">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 md:mt-20 bg-gray-50 py-12 md:py-16 px-6 md:px-16 mb-12 md:mb-16 rounded-2xl"
        >
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left Side - Title and Description */}
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-normal mb-4 md:mb-6 text-gray-900">
                Why Choose Us?
              </h2>
              <div className="w-16 h-0.5 bg-gray-300 mb-4 md:mb-6"></div>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                Our commitment to excellence ensures that every installation meets the highest standards of quality and efficiency.
              </p>
            </div>

            {/* Right Side - List Items */}
            <div className="space-y-4 md:space-y-6">
              {whyChooseUs.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center mt-1">
                    <svg
                      className="w-4 h-4 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-base md:text-lg leading-relaxed">{reason}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Value Added Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Value-Added Services</h2>
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {valueAddedServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow p-4 md:p-6 flex items-center"
              >
                <svg
                  className="w-6 h-6 md:w-8 md:h-8 text-blue-500 mr-3 md:mr-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span className="text-gray-700 text-sm md:text-base">{service}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Schedule Service?</h2>
          <p className="text-gray-600 mb-6 text-sm md:text-base">
            Contact us today for maintenance plans or emergency repair services.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors text-sm md:text-base"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default HVACMaintenanceRepairPage;