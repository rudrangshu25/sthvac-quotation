"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const AboutSection = () => {
  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <div className="absolute inset-0 bg-white" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left - 2x2 Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            {/* Left Content - Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              {/* Background Border */}
              <div className="absolute -bottom-10 -right-0 w-[88%] h-[94%] rounded-xl bg-[#19dcca]"></div>

              {/* Image in front */}
              <div className="relative h-[500px] lg:h-[600px] w-11/12 overflow-hidden shadow-xl z-10">
                <Image
                  src="/about2.jpg"
                  alt="Professional HVAC Worker"
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            {/* Eyebrow to mirror the reference style */}
            <p className="text-muted-foreground uppercase tracking-wide text-sm mb-3">
              About Us
            </p>
            {/* Title styled similarly to the reference’s bold heading */}
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Read About Our Company
            </h2>

            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p className="text-base">
                We would like to take the opportunity to introduce ourselves for
                installation & maintenance of your HVAC & LT Electrical System.
                S T HVAC SERVICES is committed to serve you best, and will be
                stubborn on the point 24X7.
              </p>
              <p className="text-base">
                Our Super skilled, Semi Skilled and Skilled Technicians will be
                equipped with all tools and tackles to meet the demand on time.
              </p>
              <p className="text-base">
                We are committed to you in the strategic design and seamless
                execution of innovative, state-of-the-art technology HVAC
                systems that are delivered within budget and agreed time scales.
                We also operates an after sales support, providing functional
                and technological repair and maintenance services for their
                products.
              </p>
              <p className="text-base">
                Starting from Supply, Installation, Commissioning & Testing
                (SITC), field and warranty support to on going help desk,
                carry-in repair and reverse logistics, S T HVAC delivers
                &apos;end to end&apos; service solutions, designed to fulfil and
                enhance service level commitments, enabling partners to better
                serve their customers in an efficient and cost effective manner.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
