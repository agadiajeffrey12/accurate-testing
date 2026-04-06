"use client";

import { motion } from "framer-motion";
import { Factory, Zap, Building2, Heart, ArrowRight, CheckCircle2, Truck, Cpu } from "lucide-react";

const industries = [
  {
    id: "oil-gas",
    icon: Factory,
    title: "Oil & Gas",
    description: "Comprehensive testing and inspection services for the oil and gas industry, from upstream exploration to downstream distribution.",
    services: [
      "Material testing for drilling equipment",
      "Pipeline inspection and testing",
      "Pressure vessel certification",
      "Weld inspection and testing",
      "Corrosion assessment",
      "Quality control for refineries"
    ],
    benefits: [
      "Enhanced safety and compliance",
      "Reduced downtime and maintenance costs",
      "Extended equipment lifespan",
      "Regulatory compliance assurance",
      "Improved operational efficiency"
    ]
  },
  {
    id: "electrical",
    icon: Zap,
    title: "Electrical",
    description: "Quality assurance and testing solutions for electrical infrastructure, ensuring safety and reliability across power systems.",
    services: [
      "Electrical equipment testing",
      "Cable and wire testing",
      "Switchgear inspection",
      "Transformer testing",
      "Grounding system verification",
      "Safety system testing"
    ],
    benefits: [
      "Reliable power distribution",
      "Reduced electrical failures",
      "Compliance with electrical codes",
      "Enhanced worker safety",
      "Optimized system performance"
    ]
  },
  {
    id: "construction",
    icon: Building2,
    title: "Construction & Infrastructure",
    description: "Comprehensive testing and surveying services for building and infrastructure projects of all sizes.",
    services: [
      "Concrete testing and inspection",
      "Structural steel testing",
      "Soil investigation and testing",
      "Construction surveying",
      "Asphalt testing",
      "Quality control inspections"
    ],
    benefits: [
      "Structural integrity assurance",
      "Compliance with building codes",
      "Cost-effective construction",
      "Reduced rework and defects",
      "Project timeline adherence"
    ]
  },
  {
    id: "healthcare",
    icon: Heart,
    title: "Healthcare",
    description: "Specialized engineering services for medical facilities, ensuring safety, compliance, and operational efficiency.",
    services: [
      "Medical gas system testing",
      "Hospital infrastructure inspection",
      "Equipment calibration",
      "Electrical safety testing",
      "HVAC system verification",
      "Sterilization equipment testing"
    ],
    benefits: [
      "Patient and staff safety",
      "Regulatory compliance",
      "Uninterrupted operations",
      "Equipment reliability",
      "Infection control assurance"
    ]
  },
  {
    id: "transportation",
    icon: Truck,
    title: "Transportation",
    description: "Engineering testing services for transportation infrastructure, including roads, bridges, and railways.",
    services: [
      "Pavement testing and analysis",
      "Bridge structural testing",
      "Railway track inspection",
      "Highway material testing",
      "Tunnel inspection",
      "Traffic infrastructure testing"
    ],
    benefits: [
      "Safe transportation networks",
      "Reduced maintenance costs",
      "Extended infrastructure life",
      "Improved traffic flow",
      "Compliance with transport standards"
    ]
  },
  {
    id: "manufacturing",
    icon: Cpu,
    title: "Manufacturing",
    description: "Quality assurance and testing solutions for manufacturing operations, ensuring product consistency and reliability.",
    services: [
      "Raw material testing",
      "Product quality inspection",
      "Process validation",
      "Equipment calibration",
      "Failure analysis",
      "Supplier quality audits"
    ],
    benefits: [
      "Consistent product quality",
      "Reduced waste and rework",
      "Improved production efficiency",
      "Customer satisfaction",
      "Competitive advantage"
    ]
  }
];

export default function IndustriesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px),
                             radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Industries We Serve
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Delivering specialized engineering testing services across diverse sectors
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#1e3a8a] transition-colors">
                  <industry.icon className="text-[#1e3a8a] group-hover:text-white transition-colors" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{industry.title}</h3>
                <p className="text-gray-600 mb-6">{industry.description}</p>
                
                <div className="border-t border-gray-100 pt-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="text-[#f59e0b]" size={18} />
                    Key Services
                  </h4>
                  <ul className="space-y-2">
                    {industry.services.slice(0, 3).map((service, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                        <ArrowRight className="text-[#1e3a8a] flex-shrink-0 mt-0.5" size={14} />
                        {service}
                      </li>
                    ))}
                    {industry.services.length > 3 && (
                      <li className="text-[#1e3a8a] text-sm font-medium">
                        +{industry.services.length - 3} more services
                      </li>
                    )}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Details Sections */}
      {industries.slice(0, 4).map((industry, index) => (
        <section 
          key={industry.id} 
          id={industry.id}
          className={`py-20 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#f59e0b]/10 rounded-xl flex items-center justify-center">
                    <industry.icon className="text-[#f59e0b]" size={32} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{industry.title}</h2>
                </div>
                <p className="text-xl text-gray-600 mb-8">{industry.description}</p>

                <h3 className="text-lg font-semibold text-gray-900 mb-4">Our Services</h3>
                <div className="grid grid-cols-1 gap-3">
                  {industry.services.map((service, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="text-[#1e3a8a] flex-shrink-0 mt-0.5" size={18} />
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] rounded-2xl p-8 text-white">
                  <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <CheckCircle2 className="text-[#f59e0b]" size={24} />
                    Benefits for Your Business
                  </h3>
                  <div className="space-y-4">
                    {industry.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <ArrowRight className="text-[#f59e0b] flex-shrink-0 mt-0.5" size={18} />
                        <span className="text-gray-100">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1e3a8a] to-[#1e40af]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Serve Your Industry?
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Contact us to discuss how our services can benefit your specific industry needs.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#f59e0b] hover:bg-[#fbbf24] text-white font-semibold rounded-lg transition-all duration-200"
            >
              Get in Touch
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}