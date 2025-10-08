import React from 'react'
import ServiceHero from '@/components/service/service-hero'

const Servicepage = () => {
  return (
    <section className="relative overflow-hidden">
      <ServiceHero />
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Our Services
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Professional HVAC solutions tailored to your needs
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Installation</h3>
            <p className="text-gray-600">Professional installation of HVAC systems with quality assurance.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Maintenance</h3>
            <p className="text-gray-600">Regular maintenance services to keep your systems running efficiently.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Repair</h3>
            <p className="text-gray-600">24/7 emergency repair services for all HVAC system types.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Servicepage