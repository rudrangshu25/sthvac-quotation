"use client";
import { useEffect } from "react";

const GoogleReviews = () => {
  useEffect(() => {
    // Append the Elfsight script once
    const script = document.createElement("script");
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* ---- Header ---- */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
          What Our Customers and Team Say
        </h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          At ST HVAC, we value both the people we serve and the professionals
          who make it possible. Here’s what our clients and employees share
          about their experience with us.
        </p>

        {/* ---- Elfsight Widget ---- */}
        <div
          className="elfsight-app-73b58890-d55c-4c71-a0f3-31d5cb37bd7a"
          data-elfsight-app-lazy
        ></div>
      </div>
    </section>
  );
};

export default GoogleReviews;
