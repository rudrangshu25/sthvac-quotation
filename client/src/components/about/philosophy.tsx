"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const Philosophy = () => {
  const philosophyContent = {
    title: "Our Philosophy",
    paragraphs: [
      "Being always there for our customers. Excellent support and service is the backbone of ST HVAC. It's one of our distinguishing features and strength. Just as you can rely on ST HVAC SERVICES for our valued commitments and solutions which never fail. For thorough reliability and responsiveness, ST HVAC SERVICES is managed through a highly efficient Personnel. Continuous Visit of Engineers and Disciplinary Staffs will be done as committed.",
      "As one of India's largest chains in organized repair, we also extends direct to customer's service and support. To offer a great working environment for employees, clients, vendors and stakeholders by sustaining long-term growth and customer satisfaction.",
      "We offer high-quality services at unbeatable prices and give you a pleasant and satisfying personalized experience that suits your business requirements. We possess a deep understanding of the needs of modern businesses. We understand what you need to stand out from the crowd. Using innovation and technology, we will make sure that you leave your competition miles behind.",
      "We operates across India. More than 150+ support vendor and logistics to reach every corner in India. We are one of the strongest player in the market to serve quality support with guaranteed SLA because we only focus on what we are good in.",
      "We are happy to announce that now we are the service partner of more than 12+ brands and still signing."
    ]
  };
  return (
    <section className="relative overflow-hidden py-20 lg:py-24 ">
      {/* Background */}
      <div className="absolute inset-0 bg-white" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24  items-start">
          {/* Left Content - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                {philosophyContent.title}
              </h2>
              <div className="space-y-5 leading-relaxed text-muted-foreground">
                {philosophyContent.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            {/* Background Border */}
            <div className="absolute -bottom-10 -left-10 w-[88%] h-[94%] rounded-xl bg-[#19dcca]"></div>

            {/* Image in front */}
            <div className="relative h-[500px] lg:h-[600px] w-11/12 overflow-hidden shadow-xl z-10">
              <Image
                src="/about1.jpg"
                alt="Professional HVAC Worker"
                fill
                className="object-cover rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
