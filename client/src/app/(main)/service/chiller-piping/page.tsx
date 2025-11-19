"use client";

import React from "react";
import { motion } from "framer-motion";

const ChillerPipingServicesPage = () => {
  const services = [
    {
      number: "01",
      title: "System Design & Engineering",
      details: [
        "Detailed layout planning based on cooling load requirements, chiller capacity, and building structure",
        "Selection of appropriate pipe sizes, materials, insulation, valves, and accessories to ensure efficient chilled water flow and minimal energy loss",
        "Design in compliance with ASHRAE standards and project specifications",
      ],
    },
    {
      number: "02",
      title: "Pipe Fabrication & Installation",
      details: [
        "Installation of chilled water supply and return lines using high-quality MS, SS, HDPE, or copper pipes",
        "Fabrication of headers, risers, manifolds, and support systems with precision welding and high safety standards",
        "Proper alignment, pressure rating compliance, vibration control, and leak-proof connections",
      ],
    },
    {
      number: "03",
      title: "Insulation & Cladding",
      details: [
        "Application of thermally efficient insulation materials such as nitrile rubber, PUF, or fiberglass to prevent condensation and temperature loss",
        "Cladding with aluminium, GI sheets, or vapour barriers to protect pipes from damage and weather exposure",
        "Ensuring continuity of insulation around valves, flanges, and fittings",
      ],
    },
    {
      number: "04",
      title: "Valve & Accessory Installation",
      details: [
        "Installation of balancing valves, butterfly valves, control valves, strainers, temperature and pressure gauges, and flow meters",
        "Integration with pumps, cooling towers, AHUs, FCUs, and other HVAC equipment",
      ],
    },
    {
      number: "05",
      title: "Testing, Flushing & Commissioning",
      details: [
        "Hydrostatic pressure testing, flushing of lines, chemical cleaning, and loop balancing to ensure smooth system operation",
        "Charging and commissioning of the chilled water system with detailed performance checks",
        "Handover with documentation, test reports, and operational guidance",
      ],
    },
    {
      number: "06",
      title: "Maintenance & Repair Services",
      details: [
        "Routine inspection of piping, insulation, valves, and pump connections",
        "Repair of leaks, corrosion, damaged insulation, and replacement of faulty components",
        "AMC (Annual Maintenance Contracts) for reliable, long-term system performance",
      ],
    },
  ];

  const benefits = [
    {
      title: "Expert Team",
      description: "Experienced and certified HVAC & piping professionals",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      ),
    },
    {
      title: "Quality Materials",
      description: "Use of high-grade materials and advanced fabrication tools",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
        />
      ),
    },
    {
      title: "Compliance",
      description: "Compliance with international standards and safety regulations",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      ),
    },
    {
      title: "Precision Installation",
      description: "Precision installation ensuring energy efficiency and durability",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
      ),
    },
    {
      title: "Reliable Support",
      description: "Timely project completion and strong after-sales support",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background Image */}
      <div className="relative h-auto min-h-[400px] md:h-[60vh] md:min-h-[500px] flex items-center justify-center overflow-hidden py-20 md:py-0">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/chillers.jpg')" }}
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
            Chiller Piping Work Services
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            At S T HVAC Sales & Services, We offer end-to-end chiller piping solutions designed to ensure efficient chilled water
            circulation, optimal cooling performance, and long-term system reliability. Our skilled
            team specializes in the design, fabrication, installation, and maintenance of chiller
            piping systems for commercial, industrial, and institutional projects.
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

        {/* Benefits Section */}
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
              {benefits.map((benefit, index) => (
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
                      {benefit.icon}
                    </svg>
                  </div>
                  <p className="text-gray-700 text-base md:text-lg leading-relaxed">{benefit.description}</p>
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
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Need Chiller Piping Services?</h2>
          <p className="text-gray-600 mb-6 text-sm md:text-base">
            Contact us today for expert chiller piping solutions tailored to your facility.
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

export default ChillerPipingServicesPage;