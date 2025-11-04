"use client";

import React, { useState, useEffect } from "react";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect-smooth";
import Image from "next/image";
import Link from "next/link";

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentBg, setCurrentBg] = useState(0);

  const words = [
    { text: "Breathe", className: "text-white font-bold" },
    { text: "Easy...", className: "text-blue-400 font-bold" },
    { text: "Live", className: "text-white font-bold" },
    { text: "Easy...", className: "text-cyan-400 font-bold" },
  ];

  const backgrounds = ["/hvac1.jpg", "/hvac2.jpg", "/gallery3.jpg","/pic3.jpg"];

  useEffect(() => {
    setIsLoaded(true);
    const bgInterval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 8000);
    return () => clearInterval(bgInterval);
  }, [backgrounds.length]);

  return (
    <section className="relative min-h-[60vh] sm:min-h-[90vh] lg:min-h-screen rounded-xl sm:rounded-3xl mx-2 sm:mx-4 md:mx-8 lg:mx-14 flex items-center justify-center overflow-hidden">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0 bg-scroll md:bg-fixed">
        {backgrounds.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-2000 ${
              index === currentBg
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          >
            <Image
              src={bg}
              alt="HVAC Background"
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 to-transparent" />
      </div>

      <div
        className={`relative z-10 w-full max-w-6xl mx-auto px-3 sm:px-6 transition-all duration-1000 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`} 
      >
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-10 items-center py-6 sm:py-16 md:py-20 lg:py-0">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left space-y-4 sm:space-y-6 lg:space-y-8">
            <h1 className="text-4xl mb-10 sm:text-5xl md:text-5xl lg:text-6xl font-bold leading-tight px-2 sm:px-0">
              <span className="text-teal-400 text-pretty font-serif">
                S T HVAC SALES AND SERVICES
              </span>
            </h1>

            {/* UPDATED FONT SIZE BELOW */}
            <div className="text-2xl md:text-3xl lg:text-4xl flex justify-center lg:justify-start px-2 sm:px-0">
              <TypewriterEffectSmooth
                words={words}
                className="text-2xl md:text-3xl lg:text-5xl"
                cursorClassName="bg-blue-500"
              />
            </div>

            <p className="text-base lg:text-lg text-gray-300 leading-relaxed max-w-lg mx-auto lg:mx-0 px-2 sm:px-0">
              Expert heating, cooling, and air quality solutions. From emergency
              repairs to complete system installations, we deliver reliable
              comfort for your home and business.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-2 sm:px-0 pt-2 sm:pt-4">
              <Link
                href="/about"
                className="px-6 py-3 sm:px-8 sm:py-4 bg-blue-600 text-white rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-base"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {backgrounds.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBg(index)}
            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
              index === currentBg
                ? "bg-blue-600 w-6 sm:w-8"
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Switch to background ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
