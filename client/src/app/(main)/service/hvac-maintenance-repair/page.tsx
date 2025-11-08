"use client";

import React from "react";
import { motion } from "framer-motion";

const HVACMaintenanceRepairPage = () => {
  const maintenanceServices = [
    {
      title: "Preventive Maintenance",
      details: [
        "Scheduled inspections and servicing of HVAC systems to avoid equipment failure",
        "Cleaning of filters, coils, drain lines, and blower components for efficient airflow",
        "Checking refrigerant levels, thermostats, electrical connections, and control systems",
      ],
    },
    {
      title: "Performance Optimization",
      details: [
        "Calibration of system settings for optimal cooling/heating efficiency",
        "Lubrication of moving parts to minimize wear and energy consumption",
        "Air balancing to ensure uniform temperature and proper ventilation across all areas",
      ],
    },
    {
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
      title: "Emergency Breakdown Repair",
      details: [
        "24/7 trouble response for system failures or unexpected malfunctions",
        "Quick diagnosis and repair of electrical faults, gas leaks, compressor failures, thermostat issues, and more",
      ],
    },
    {
      title: "Component Repair and Replacement",
      details: [
        "Repair or replacement of worn-out parts such as motors, fans, sensors, belts, filters, valves, and control boards",
        "Use of genuine spares and manufacturer-recommended parts to ensure reliability and long-term performance",
      ],
    },
    {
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
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">HVAC Maintenance & Repair Services</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive HVAC maintenance and repair services to ensure your heating, 
            ventilation, and air conditioning systems operate efficiently, safely, and reliably 
            throughout the year. Our expert technicians help extend the life of your equipment, 
            reduce energy costs, prevent unexpected breakdowns, and create a comfortable indoor environment.
          </p>
        </motion.div>

        {/* Maintenance Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Maintenance Services</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {maintenanceServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-4 text-blue-600">{service.title}</h3>
                <ul className="space-y-3">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-600 flex items-start">
                      <span className="mr-2 text-blue-500">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Repair Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Repair Services</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {repairServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-4 text-blue-600">{service.title}</h3>
                <ul className="space-y-3">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-600 flex items-start">
                      <span className="mr-2 text-blue-500">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-16 bg-blue-50 rounded-xl p-8"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Why Choose Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((reason, index) => (
              <div
                key={index}
                className="flex items-center bg-white p-4 rounded-lg shadow"
              >
                <svg
                  className="w-6 h-6 text-blue-500 mr-3 flex-shrink-0"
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
                <span className="text-gray-700">{reason}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Value Added Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Value-Added Services</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {valueAddedServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow p-6 flex items-center"
              >
                <svg
                  className="w-8 h-8 text-blue-500 mr-4"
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
                <span className="text-gray-700">{service}</span>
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
          <h2 className="text-2xl font-bold mb-4">Ready to Schedule Service?</h2>
          <p className="text-gray-600 mb-6">
            Contact us today for maintenance plans or emergency repair services.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default HVACMaintenanceRepairPage;