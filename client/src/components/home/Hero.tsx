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

  const backgrounds = ["/hvac1.jpg", "/hvac2.jpg", "/gallery3.jpg", "/pic3.jpg"];

  useEffect(() => {
    setIsLoaded(true);
    const bgInterval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 8000);
    return () => clearInterval(bgInterval);
  }, [backgrounds.length]);

  return (
    <section className="relative min-h-[60vh] sm:min-h-[90vh] lg:min-h-screen rounded-xl sm:rounded-3xl mx-2 sm:mx-4 md:mx-8 lg:mx-10 flex items-center justify-center overflow-hidden font-sans">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0 bg-scroll md:bg-fixed">
        {backgrounds.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-2000 ${index === currentBg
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
        {/* Bluish/Whitish Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-white/10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent" />
      </div>

      <div
        className={`relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-12 sm:py-20 lg:py-0">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-2">
              <h2 className="text-blue-300 font-semibold tracking-wider uppercase text-sm sm:text-base">
                Premium HVAC Solutions
              </h2>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight drop-shadow-lg">
                Ultimate Comfort, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">
                  Effortless Living
                </span>
              </h1>
            </div>

            <div className="flex justify-center lg:justify-start">
              <TypewriterEffectSmooth
                words={words}
                className="text-xl sm:text-2xl lg:text-3xl font-medium"
                cursorClassName="bg-cyan-400"
              />
            </div>

            <p className="text-lg sm:text-xl text-blue-100/90 leading-relaxed max-w-2xl font-light">
              Expert heating, cooling, and air quality solutions tailored for you.
              From emergency repairs to complete system installations, we deliver
              reliable comfort for your home and business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link
                href="/about"
                className="group relative px-8 py-4 bg-white text-blue-900 rounded-full font-bold shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-blue-50 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {backgrounds.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBg(index)}
            className={`h-1.5 rounded-full transition-all duration-500 ${index === currentBg
              ? "bg-white w-8 shadow-[0_0_10px_rgba(255,255,255,0.8)]"
              : "bg-white/30 w-2 hover:bg-white/60"
              }`}
            aria-label={`Switch to background ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
