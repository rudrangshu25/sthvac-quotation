"use client";

import React from "react";
import { motion } from "framer-motion";

const HVACInstallationPage = () => {
  const services = [
    {
      title: "Site Evaluation & System Design",
      details: [
        "Detailed assessment of building layout, load calculations, ventilation requirements, and customer preferences.",
        "Customized HVAC system design to ensure proper airflow, temperature control, and energy efficiency.",
      ],
    },
    {
      title: "Professional Equipment Installation",
      details: [
        "Installation of split units, ductable systems, VRV/VRF systems, chillers, air handling units (AHUs), fresh air units, exhaust systems, and more.",
        "Proper placement, mounting, and secure fitting of indoor and outdoor units as per manufacturer guidelines and safety standards.",
      ],
    },
    {
      title: "Ducting & Piping Works",
      details: [
        "Fabrication and installation of insulated ducting, copper piping, drainage lines, and refrigerant connections ensuring leak-proof performance.",
        "Use of high-quality materials to prevent thermal losses and ensure long service life.",
      ],
    },
    {
      title: "Electrical & Control Wiring",
      details: [
        "Safe and compliant installation of electrical power supply, control panels, thermostats, and automation systems.",
        "Integration of advanced control systems such as BMS (Building Management System) or smart home solutions.",
      ],
    },
    {
      title: "Testing, Commissioning & Handover",
      details: [
        "System pressure testing, vacuuming, gas charging, and performance verification.",
        "Final inspection to ensure smooth operation, energy efficiency, and compliance with safety and industry standards.",
        "Handover with operational training and documentation.",
      ],
    },
    {
      title: "Post-Installation Support",
      details: [
        "Warranty support, maintenance guidance, and periodic service plans available to ensure long-term system reliability.",
      ],
    },
  ];

  const whyChooseUs = [
    "Certified and experienced HVAC professionals",
    "Use of trusted brands and quality components",
    "Compliance with international standards and local regulations",
    "On-time project completion with minimal disruption",
    "Transparent pricing and customer-focused service",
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">HVAC Installation Services</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide professional HVAC installation services designed to deliver optimal comfort, 
            energy efficiency, and long-lasting performance. Whether for residential, commercial, 
            or industrial applications, our experienced team ensures seamless installation of heating, 
            ventilation, and air conditioning systems tailored to your specific requirements.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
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
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 bg-blue-50 rounded-xl p-8"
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-6">
            Contact us today for a free consultation and quote for your HVAC installation needs.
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

export default HVACInstallationPage;