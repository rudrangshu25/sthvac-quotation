"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const AboutSection = () => {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-24 bg-[#f7f9fa]">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left - Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Decorative border accent */}
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl opacity-10 blur-xl" />

              {/* Main image container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative w-full aspect-[4/3] sm:aspect-[3/4] lg:aspect-square">
                  <Image
                    src="/tech5.png"
                    alt="Professional HVAC Worker"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                  {/* Overlay gradient for better text contrast if needed */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-2xl -z-10 hidden sm:block" />
            </div>
          </motion.div>

          {/* Right - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="order-1 lg:order-2"
          >
            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="inline-block mb-4"
            >
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-700 border border-blue-200">
                About Us
              </span>
            </motion.div>

            {/* Main heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 lg:mb-8 text-gray-900 leading-tight">
              Read About Our Company
            </h2>

            {/* Content paragraphs with enhanced styling */}
            <div className="space-y-4 lg:space-y-5">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-base sm:text-lg leading-relaxed text-gray-700"
              >
                We would like to take the opportunity to introduce ourselves for
                installation & maintenance of your HVAC & LT Electrical System.
                S T HVAC SERVICES is committed to serve you best, and will be
                stubborn on the point 24X7.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
                className="text-base sm:text-lg leading-relaxed text-gray-700"
              >
                Our Super skilled, Semi Skilled and Skilled Technicians will be
                equipped with all tools and tackles to meet the demand on time.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-base sm:text-lg leading-relaxed text-gray-700"
              >
                We are committed to you in the strategic design and seamless
                execution of innovative, state-of-the-art technology HVAC
                systems that are delivered within budget and agreed time scales.
                We also operates an after sales support, providing functional
                and technological repair and maintenance services for their
                products.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                viewport={{ once: true }}
                className="text-base sm:text-lg leading-relaxed text-gray-700"
              >
                Starting from Supply, Installation, Commissioning & Testing
                (SITC), field and warranty support to on going help desk,
                carry-in repair and reverse logistics, S T HVAC delivers
                &apos;end to end&apos; service solutions, designed to fulfil and
                enhance service level commitments, enabling partners to better
                serve their customers in an efficient and cost effective manner.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
