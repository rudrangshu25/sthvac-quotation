"use client";

import React from "react";

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="flex items-end justify-center space-x-2">
        <div className="h-12 w-3 bg-blue-600 rounded-full bar-1"></div>
        <div className="h-12 w-3 bg-blue-600 rounded-full bar-2"></div>
        <div className="h-12 w-3 bg-blue-600 rounded-full bar-3"></div>
        <div className="h-12 w-3 bg-blue-600 rounded-full bar-4"></div>
        <div className="h-12 w-3 bg-blue-600 rounded-full bar-5"></div>
      </div>
    </div>
  );
};

export default Loader;
