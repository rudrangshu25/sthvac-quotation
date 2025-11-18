"use client";

import React from "react";
import Link from "next/link";

const TermsOfServicePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom section-padding">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb Navigation */}
          <div className="mb-8">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600">
                    Home
                  </Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                    </svg>
                    <span className="ml-1 text-sm font-medium text-gray-500 md:ml-2">Terms of Service</span>
                  </div>
                </li>
              </ol>
            </nav>
          </div>

          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-responsive-xl font-bold text-gray-900 mb-4">
              Terms of Service
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Please read these terms carefully before using our services. By accessing our website or engaging with ST HVAC Sales & Services, you agree to be bound by these terms.
            </p>
          </div>

          {/* Content Sections */}
          <div className="bg-white rounded-2xl shadow-custom p-8 md:p-12 space-y-8">
            <section className="animate-fadeIn">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
                Agreement to Terms
              </h2>
              <p className="text-gray-700 leading-relaxed">
                By accessing our website, scheduling a service, or engaging with ST HVAC Sales & Services (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;), you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access our services.
              </p>
            </section>

            <section className="animate-fadeIn animate-delay-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
                Services
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We provide professional HVAC services, including but not limited to the installation, repair, and maintenance of heating, ventilation, and air conditioning systems for residential and commercial properties. All services are performed by our qualified technicians.
              </p>
            </section>

            <section className="animate-fadeIn animate-delay-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                Estimates, Quotes, and Payment
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                All quotes or estimates provided are based on the information available at the time of assessment. The final invoice may vary if unforeseen complications or additional necessary work is discovered.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Payment is due in full upon completion of the service, unless other arrangements have been made in writing. We accept Cash, Credit Cards, Bank Transfer, and other standard payment methods.
              </p>
            </section>

            <section className="animate-fadeIn animate-delay-300">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
                Scheduling and Cancellations
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Appointments can be scheduled through our website or by phone. We require at least 24 hours&apos; notice for any cancellation or rescheduling. Cancellations made with less than 24 hours&apos; notice may be subject to a cancellation fee of ₹500.
              </p>
            </section>

            <section className="animate-fadeIn animate-delay-400">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">5</span>
                Warranty
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We provide a workmanship warranty of 90 days on all repairs and installations. This covers the labor performed by our technicians.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Parts and equipment are covered by the manufacturer&apos;s warranty, and we will facilitate claims on your behalf where possible. This warranty does not cover issues arising from misuse, neglect, or pre-existing conditions of your HVAC system.
              </p>
            </section>

            <section className="animate-fadeIn animate-delay-500">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">6</span>
                Limitation of Liability
              </h2>
              <p className="text-gray-700 leading-relaxed">
                To the fullest extent permitted by law, ST HVAC Sales & Services shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, resulting from your use of our services. Our total liability for any claim arising out of our services is limited to the amount you paid us for the service in question.
              </p>
            </section>

            <section className="animate-fadeIn animate-delay-700">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">7</span>
                Governing Law
              </h2>
              <p className="text-gray-700 leading-relaxed">
                These Terms shall be governed and construed in accordance with the laws of West Bengal, India, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="animate-fadeIn animate-delay-1000">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">8</span>
                Changes to Terms
              </h2>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms of Service on this page.
              </p>
            </section>

            <section className="animate-fadeIn animate-delay-1000">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">9</span>
                Contact Us
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">If you have any questions about these Terms, please contact us:</p>
              <div className="bg-gray-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <span className="font-semibold w-16">Email:</span>
                    <a href="mailto:sthvacsalesservices@gmail.com" className="text-blue-600 hover:text-blue-800 transition-colors">
                      sthvacsalesservices@gmail.com
                    </a>
                  </li>
                  <li className="flex items-center">
                    <span className="font-semibold w-16">Phone:</span>
                    <span>8240792802 / 9903735840</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-semibold w-16 mt-1">Address:</span>
                    <span>A 32 / 2 Rabindrapally Garia, Kolkata - 700096</span>
                  </li>
                </ul>
              </div>
            </section>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              Last updated: October 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
