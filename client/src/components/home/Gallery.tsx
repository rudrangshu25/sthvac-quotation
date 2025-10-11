"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";


const photoGallery = [
  {
    id: 1,
    src: "/gallery4.jpg",
    title: "Chiller Plant Installation",
    description:
      "High-efficiency chiller system installed for a commercial complex ensuring optimized cooling performance.",
    position: "top-left",
  },
  {
    id: 2,
    src: "/gallery1.jpg",
    title: "VRV System Setup",
    description:
      "Modern VRV air conditioning installation offering energy-efficient temperature control for large office spaces.",
    position: "center-large",
  },
  {
    id: 3,
    src: "/gallery2.jpg",
    title: "Ducting and Airflow Design",
    description:
      "Precision ducting layout ensuring balanced airflow and enhanced indoor air quality across multiple zones.",
    position: "top-right",
  },
  {
    id: 4,
    src: "/gallery3.jpg",
    title: "Cold Storage Solution",
    description:
      "Customized cold room with advanced temperature management for industrial-grade food preservation.",
    position: "middle-left",
  },
  {
    id: 5,
    src: "/chillers.jpg",
    title: "Industrial Chiller Maintenance",
    description:
      "Comprehensive maintenance program improving efficiency and lifespan of industrial chillers.",
    position: "middle-right",
  },
  {
    id: 6,
    src: "/gallery5.jpg",
    title: "HVAC Retrofit Project",
    description:
      "Upgrading outdated HVAC systems with eco-friendly and cost-saving technologies.",
    position: "bottom-left-wide",
  },
  {
    id: 7,
    src: "/gallery1.jpg",
    title: "Air Handling Unit Installation",
    description:
      "Optimized AHU setup with energy recovery systems for balanced humidity and temperature control.",
    position: "bottom-right-wide",
  },
];

// 2. A map to translate descriptive positions into Tailwind CSS grid classes
const positionToClassMap: { [key: string]: string } = {
  "top-left": "md:col-start-1 md:row-start-1",
  "center-large": "md:col-start-2 md:row-start-1 md:col-span-2 md:row-span-2",
  "top-right": "md:col-start-4 md:row-start-1",
  "middle-left": "md:col-start-1 md:row-start-2",
  "middle-right": "md:col-start-4 md:row-start-2",
  "bottom-left-wide": "md:col-start-1 md:row-start-3 md:col-span-2",
  "bottom-right-wide": "md:col-start-3 md:row-start-3 md:col-span-2",
};

export default function RedesignedGallery() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Heading section (unchanged) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Project Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our finest installations and maintenance projects in the
            world of modern HVAC and climate control solutions.
          </p>
        </motion.div>

        {/* 3. Unified, data-driven grid for both mobile and desktop */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 md:h-[600px]">
          {photoGallery.map((photo, index) => (
            <GalleryItem
              key={photo.id}
              photo={photo}
              delay={index * 0.1}
              className={positionToClassMap[photo.position] || ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// 4. Enhanced reusable gallery item with improved hover effects
const GalleryItem = ({
  photo,
  delay = 0,
  className = "",
}: {
  photo: { src: string; title: string; description: string; position: string };
  delay?: number;
  className?: string;
}) => {
  const isLarge = photo.position === "center-large";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className={`relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 aspect-[4/3] md:aspect-auto ${className}`}
    >
      <Image
        src={photo.src}
        alt={photo.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
        <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
          <p
            className={`font-bold mb-1 text-right ${
              isLarge ? "text-xl" : "text-lg"
            }`}
          >
            {photo.title}
          </p>
          <p
            className={`text-right ${
              isLarge ? "text-base" : "text-sm"
            } text-gray-200`}
          >
            {photo.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
