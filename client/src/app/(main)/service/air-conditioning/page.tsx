"use client";

import React from "react";
import { motion } from "framer-motion";

const AirConditioningServicesPage = () => {
  const services = [
    {
      title: "Installation & Commissioning",
      details: [
        "Supply and installation of split ACs, ductable systems, cassette units, VRV/VRF systems, package units, and central AC systems",
        "Site surveys, load calculations, and customized system design to meet space requirements",
        "Professional installation of indoor/outdoor units, copper piping, insulation, drainage lines, and electrical connections",
        "Proper testing, gas charging, system balancing, and commissioning as per industry standards",
      ],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
    },
    {
      title: "Preventive Maintenance",
      details: [
        "Scheduled maintenance services to enhance cooling efficiency and extend the lifespan of AC systems",
        "Cleaning of air filters, cooling coils, drain pans, and blower units",
        "Checking refrigerant levels, electrical circuits, thermostat functions, and overall system performance",
      ],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      ),
    },
    {
      title: "Repair & Troubleshooting",
      details: [
        "Quick response to system breakdowns, cooling issues, unusual noises, or water leakage",
        "Diagnosis and repair of compressor faults, fan motor issues, circuit board failures, sensor errors, or gas leaks",
        "Replacement of damaged parts using high-quality, genuine spares",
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
      title: "System Upgrade & Retrofit",
      details: [
        "Energy-efficient upgrades for old or underperforming systems",
        "Conversion to eco-friendly refrigerants and smart automation controls",
        "Duct modification and system redesign to improve airflow and cooling capacity",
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
    {
      title: "Annual Maintenance Contracts (AMC)",
      details: [
        "Comprehensive AMC plans for homes, offices, shops, hospitals, hotels, and industrial facilities",
        "Includes routine inspections, cleaning, preventive repairs, and priority service support",
      ],
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      ),
    },
  ];

  const whyChooseUs = [
    "Skilled and certified technicians",
    "Use of trusted brands and high-quality materials",
    "On-time execution, minimal disruption, and clean workmanship",
    "Energy-efficient and cost-effective cooling solutions",
    "Transparent pricing and reliable after-sales support",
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Air Conditioning Services</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            At S T HVAC Sales & Services, We provide complete air conditioning solutions designed to deliver comfort, efficiency, 
            and reliability for residential, commercial, and industrial spaces. From installation 
            and maintenance to repair and system upgrades, our expert team ensures your indoor 
            environment remains cool, clean, and energy-efficient throughout the year.
          </p>
        </motion.div>

        {/* Services Section */}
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

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Need Air Conditioning Services?</h2>
          <p className="text-gray-600 mb-6">
            Contact us today for expert air conditioning solutions tailored to your needs.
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

export default AirConditioningServicesPage;