import { Thermometer, Zap, Shield, CheckCircle2 } from "lucide-react";

const philosophyPillars = [
  {
    icon: Thermometer,
    title: "Precision Climate Control",
    description:
      "We engineer intelligent systems that maintain optimal comfort year-round, adapting to your unique needs with advanced technology and expert calibration.",
    points: [
      "Smart temperature management",
      "Energy-efficient solutions",
      "24/7 optimal comfort",
    ],
  },
  {
    icon: Zap,
    title: "Reliability & Performance",
    description:
      "Every system we install is built to last. From installation to maintenance, we ensure consistent performance and minimal disruptions to your daily life.",
    points: [
      "Professional installation",
      "Preventive maintenance",
      "Rapid response support",
    ],
  },
  {
    icon: Shield,
    title: "Integrity & Trust",
    description:
      "We operate with complete transparency. No hidden fees, honest assessments, and straightforward solutions—because your trust is our most valuable asset.",
    points: [
      "Transparent pricing",
      "Honest recommendations",
      "Certified technicians",
    ],
  },
];

export default function PhilosophySection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 text-balance">
            Our Core Philosophy
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto text-balance">
            Three principles guide everything we do
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {philosophyPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="group bg-white border-2 border-slate-100 rounded-xl p-8 hover:border-blue-500 hover:shadow-lg transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
                  <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {pillar.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-3">
                  {pillar.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-balance">
            Experience the Difference
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto text-balance leading-relaxed">
            Join thousands of satisfied customers who trust us to keep their
            spaces perfectly comfortable
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
          >
          Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
