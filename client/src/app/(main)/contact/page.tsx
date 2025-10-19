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
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const ContactPage = () => {
  const contactDetails = [
    {
      icon: <Phone size={24} className="text-white" />,
      title: "Phone",
      value: "+91-8240792802 / 9903735840 / 0332410-1080",
    },
    {
      icon: <MapPin size={24} className="text-white" />,
      title: "Address",
      value: "A 32 / 2 Rabindrapally Garia, Kolkata - 700096",
    },
    {
      icon: <Mail size={24} className="text-white" />,
      title: "Email",
      value:"customersupport@sthvacservices.com / sthvacsalesservices@gmail.com",
    },
  ];

  return (
    
    <section className="relative min-h-screen w-full overflow-hidden bg-white">
      <ContactHero />
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-cyan-50" />

      <div className="mx-auto max-w-6xl px-4 pt-20 lg:pt-24 pb-24 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="mb-16"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-2xl text-lg text-gray-600"
          >
            Reach out to us via phone or visit our office. We are here to help!
          </motion.p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="flex flex-col md:flex-row justify-center items-stretch gap-8"
        >
          {contactDetails.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex-1 rounded-2xl border border-gray-200/80 bg-blue-700 p-8 shadow-sm backdrop-blur-sm flex flex-col items-center text-center"
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-white">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <GoogleMap/>
    </section>
  );
};

export default ContactPage;
