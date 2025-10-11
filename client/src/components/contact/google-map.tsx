"use client";

import React from "react";

const GoogleMap = () => {
  return (
    <section className="py-10 px-5 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-5xl font-semibold mb-2 text-gray-800">Our office</h2>
        <p className="text-gray-600 mb-6">
          A-32, Rabindrapally, Bramhapur, Kolkata, West Bengal 700096
        </p>

        <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.7164854899406!2d88.3648812750743!3d22.460854679571465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0271ac2124244d%3A0x94ca023c5fcf1733!2sA-32%2C%20Rabindrapally%2C%20Bramhapur%2C%20Kolkata%2C%20West%20Bengal%20700096!5e1!3m2!1sen!2sin!4v1760206706599!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default GoogleMap;
