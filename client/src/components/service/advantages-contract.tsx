"use client";

import React from "react";
import { motion } from "framer-motion";
import { Wallet, CalendarDays, Wrench } from "lucide-react"; // ✅ Lucide Icons

const AdvantagesContract = () => {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="relative container mx-auto px-6 lg:px-10 max-w-6xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold tracking-widest rounded-full px-4 py-2 ring-1 ring-blue-200 mb-5">
             AMC ADVANTAGES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-4">
            Advantages of
          </h2>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
            Annual Maintenance Contract
          </h2>
        </motion.div>

        {/* Paragraph Cards */}
        <div className="space-y-12">
          {/* Paragraph 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
          >
            <h3 className="text-2xl font-semibold text-blue-700 mb-4 flex items-center gap-3">
              <Wallet className="w-8 h-8 text-blue-600" />
              Major Advantage of AMC Services
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              One of the major advantages of using annual maintenance services
              are that AMC services saves from unexpected maintenance and repair
              cost. Besides this, the clients can avail the systematically &
              timely executed annual maintenance contract services that also
              renders rounds the clock maintenance & repair from qualified
              technicians and support staff.
            </p>
          </motion.div>

          {/* Paragraph 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
          >
            <h3 className="text-2xl font-semibold text-blue-700 mb-4 flex items-center gap-3">
              <CalendarDays className="w-8 h-8 text-blue-600" />
              Planned Maintenance Advantage
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Annual maintenance contract also provides the clients with
              effective advantages of planning of the maintenance and repair
              services at regular intervals of time of the products such as air
              conditioners or heavy machinery.
            </p>
          </motion.div>

          {/* Paragraph 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 rounded-3xl p-8 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
          >
            <h3 className="text-2xl font-semibold text-blue-700 mb-4 flex items-center gap-3">
              <Wrench className="w-8 h-8 text-blue-600" />
              Genuine Spare Parts
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              The annual maintenance contract enables the clients with only the
              genuine spare parts of the machinery or air conditioners for
              better performance and durability.
            </p>
          </motion.div>
        </div>

        {/* Bottom Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-block px-8 py-4 bg-blue-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300">
            Reliable • Genuine • Timely • Efficient
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AdvantagesContract;
