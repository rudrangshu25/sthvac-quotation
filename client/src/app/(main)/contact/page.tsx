"use client";
import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Mail } from "lucide-react";
import ContactHero from "@/components/contact/contact-hero";
import GoogleMap from "@/components/contact/google-map";

// Animation variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ContactPage = () => {
  const contactDetails = [
    {
      icon: <Phone size={28} className="text-blue-700" />,
      title: "Phone",
      value: "+91-8240792802 / 9903735840 / 0332410-1080",
    },
    {
      icon: <Mail size={28} className="text-blue-700" />,
      title: "Email",
      value:
        "customersupport@sthvacservices.com sthvacsalesservices@gmail.com",
    },
    {
      icon: <MapPin size={28} className="text-blue-700" />,
      title: "Address",
      value: "A 32 / 2 Rabindrapally, Garia, Kolkata - 700096",
    },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#f7f9fa]">
      {/* Hero */}
      <ContactHero />

      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-cyan-50" />

      {/* Main content */}
      <div className="mx-auto max-w-6xl px-6 py-6 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Column - Contact Info */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="mb-20">
            <h1 className="text-4xl font-semibold text-gray-900 mb-4 text-center">
              Get in Touch
            </h1>
            <p className="text-lg text-gray-600 max-w-md text-center">
              Reach out to us via phone, email, or visit our office. We&apos;re here
              to help you with all your HVAC needs.
            </p>
          </motion.div>

          <div className="space-y-6">
            {contactDetails.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4 rounded-2xl border border-gray-200/80 bg-white p-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="p-3 bg-blue-100 rounded-full">{item.icon}</div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <GoogleMap />
      </div>
    </section>
  );
};

export default ContactPage;
