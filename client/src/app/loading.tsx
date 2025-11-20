"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Snowflake, Flame } from "lucide-react";

const Loader = () => {
  const [showCold, setShowCold] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCold((prev) => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="relative flex flex-col items-center justify-center">
        {/* Outer Ring - Cooling (Blue) */}
        <div
          className="absolute w-32 h-32 rounded-full border-4 border-transparent border-t-blue-500 border-r-blue-300 animate-spin"
          style={{ animationDuration: "2s" }}
        />

        {/* Inner Ring - Heating (Orange) */}
        <div
          className="absolute w-24 h-24 rounded-full border-4 border-transparent border-b-orange-500 border-l-orange-300"
          style={{
            animation: "spin 2s linear infinite reverse"
          }}
        />

        {/* Center Icon Switching */}
        <div className="z-10">
          <AnimatePresence mode="wait">
            {showCold ? (
              <motion.div
                key="cold"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.5 }}
                className="text-blue-500"
              >
                <Snowflake size={40} />
              </motion.div>
            ) : (
              <motion.div
                key="hot"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.5 }}
                className="text-orange-500"
              >
                <Flame size={40} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.p
          className="mt-24 font-medium tracking-widest text-sm uppercase bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-orange-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
        >
          Balancing Comfort
        </motion.p>
      </div>
    </div>
  );
};

export default Loader;
