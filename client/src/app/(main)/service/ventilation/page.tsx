"use client";

import React from "react";
import { motion } from "framer-motion";

const VentilationServicesPage = () => {
  const services = [
    {
      title: "Ventilation System Design & Installation",
      details: [
        "Custom design of fresh air systems, exhaust systems, and mechanical ventilation units (MVUs)",
        "Installation of exhaust fans, fresh air handling units (FAHUs), heat recovery ventilators (HRVs), and energy recovery ventilators (ERVs)",
        "Proper placement of ducts, vents, air grills, louvers, and diffusers to ensure optimal airflow and indoor air distribution",
      ],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
        />
      ),
    },
    {
      title: "Ductwork Fabrication & Installation",
      details: [
        "Fabrication and installation of GI, aluminium, and insulated ducts as per project specifications",
        "Leak-proof duct joints, proper insulation, and airflow balancing for efficient system performance",
        "Use of volume control dampers (VCD), fire dampers, and sound attenuators based on system requirements",
      ],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
        />
      ),
    },
    {
      title: "Indoor Air Quality Improvement",
      details: [
        "Solutions for improving air quality by reducing pollutants, humidity, and CO₂ levels",
        "Integration of filters, UV lamps, air purifiers, and HEPA filtration systems",
        "Designing systems compliant with ASHRAE, SMACNA, and local ventilation standards",
      ],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
    },
    {
      title: "Maintenance & Repair Services",
      details: [
        "Regular inspection and cleaning of ducts, fans, motors, and filters",
        "Repair and replacement of faulty components such as bearings, belts, motors, and control units",
        "Performance testing to ensure proper airflow rates, static pressure, and system reliability",
      ],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
        />
      ),
    },
    {
      title: "Specialized Ventilation Solutions",
      details: [
        "Industrial exhaust systems for factories, kitchens, workshops, parking areas, and hazardous environments",
        "Smoke ventilation and pressurization systems for staircases, basements, and fire escape routes",
        "Energy-efficient solutions using heat recovery and demand-controlled ventilation technologies",
      ],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      ),
    },
  ];

  const whyChooseUs = [
    {
      title: "Skilled Engineers & Technicians",
      description: "Expert team with extensive experience in ventilation systems",
    },
    {
      title: "Quality Materials",
      description: "High-quality materials and precision installation techniques",
    },
    {
      title: "Compliance",
      description: "Adherence to international standards and safety codes",
    },
    {
      title: "Efficient Design",
      description: "Energy-efficient, low-noise, and durable system designs",
    },
    {
      title: "Reliable Support",
      description: "Timely project completion and dedicated after-sales support",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Ventilation Services</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide reliable and efficient ventilation solutions that enhance indoor air quality, 
            ensure proper airflow, and promote a healthy and comfortable environment. Our services 
            cater to residential, commercial, and industrial facilities, ensuring compliance with 
            safety standards and energy efficiency guidelines.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <svg
                  className="w-8 h-8 text-blue-500 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {service.icon}
                </svg>
                <h3 className="text-xl font-semibold text-blue-600">{service.title}</h3>
              </div>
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
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-blue-50 rounded-xl p-8 mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold text-blue-600 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Ready to Improve Your Ventilation?</h2>
          <p className="text-gray-600 mb-6">
            Contact us today for expert ventilation solutions tailored to your needs.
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

export default VentilationServicesPage;