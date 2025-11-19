"use client";

import React from "react";
import { motion } from "framer-motion";

const AirConditioningServicesPage = () => {
  const services = [
    {
      number: "01",
      title: "Site Evaluation & System Design",
      details: [
        "Detailed assessment of building layout, load calculations, ventilation requirements, and customer preferences.",
        "Customized HVAC system design to ensure proper airflow, temperature control, and energy efficiency.",
      ],
    },
    {
      number: "02",
      title: "Professional Equipment Installation",
      details: [
        "Installation of split units, ductable systems, VRV/VRF systems, chillers, air handling units (AHUs), fresh air units, exhaust systems, and more.",
        "Proper placement, mounting, and secure fitting of indoor and outdoor units as per manufacturer guidelines and safety standards.",
      ],
    },
    {
      number: "03",
      title: "Ducting & Piping Works",
      details: [
        "Fabrication and installation of insulated ducting, copper piping, drainage lines, and refrigerant connections ensuring leak-proof performance.",
        "Use of high-quality materials to prevent thermal losses and ensure long service life.",
      ],
    },
    {
      number: "04",
      title: "Electrical & Control Wiring",
      details: [
        "Safe and compliant installation of electrical power supply, control panels, thermostats, and automation systems.",
        "Integration of advanced control systems such as BMS (Building Management System) or smart home solutions.",
      ],
    },
    {
      number: "05",
      title: "Testing, Commissioning & Handover",
      details: [
        "System pressure testing, vacuuming, gas charging, and performance verification.",
        "Final inspection to ensure smooth operation, energy efficiency, and compliance with safety and industry standards.",
        "Handover with operational training and documentation.",
      ],
    },
    {
      number: "06",
      title: "Post-Installation Support",
      details: [
        "Warranty support, maintenance guidance, and periodic service plans available to ensure long-term system reliability.",
      ],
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
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background Image */}
      <div className="relative h-auto min-h-[400px] md:h-[60vh] md:min-h-[500px] flex items-center justify-center overflow-hidden py-20 md:py-0">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/air-conditioner.jpg')" }}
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
            Air Conditioning Services
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            At S T HVAC Sales & Services, We provide complete air conditioning solutions designed to deliver comfort, efficiency,
            and reliability for residential, commercial, and industrial spaces. From installation
            and maintenance to repair and system upgrades, our expert team ensures your indoor
            environment remains cool, clean, and energy-efficient throughout the year.
          </p>
        </motion.div>
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid gap-8 md:gap-12 md:grid-cols-2 lg:grid-cols-3 mb-12 md:mb-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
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
        </motion.div>

        {/* Why Choose Us Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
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
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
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

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Need Air Conditioning Services?</h2>
          <p className="text-gray-600 mb-6 text-sm md:text-base">
            Contact us today for expert air conditioning solutions tailored to your needs.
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

export default AirConditioningServicesPage;