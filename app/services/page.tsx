"use client";

import { motion } from "framer-motion";
import { Beaker, Package, Map, Gauge, ArrowRight, CheckCircle2, Clock, Shield } from "lucide-react";

const services = [
  {
    id: "material-testing",
    icon: Beaker,
    title: "Material Testing",
    description: "Our comprehensive material testing services ensure the quality, durability, and safety of construction materials and industrial components.",
    fullDescription: "We provide comprehensive laboratory and field testing services for a wide range of materials including concrete, steel, aggregates, asphalt, soils, and more. Our state-of-the-art testing facilities and experienced technicians ensure accurate results that meet international standards.",
    benefits: [
      "Ensure material quality and compliance with specifications",
      "Identify potential defects before they become problems",
      "Reduce construction failures and associated costs",
      "Verify material properties for design requirements",
      "Provide documentation for quality assurance"
    ],
    useCases: [
      "Pre-construction material verification",
      "Quality control during construction",
      "Failure investigation and forensic analysis",
      "Material specification development",
      "Third-party independent testing"
    ],
    tests: [
      "Concrete compressive strength testing",
      "Steel tensile and bend testing",
      "Aggregate sieve analysis",
      "Soil classification and compaction",
      "Asphalt mix design testing"
    ]
  },
  {
    id: "material-management",
    icon: Package,
    title: "Material Management",
    description: "End-to-end material management solutions that optimize supply chain efficiency and ensure material quality from procurement to installation.",
    fullDescription: "Our material management services cover the entire lifecycle of materials in construction and industrial projects. We help clients manage procurement, tracking, storage, and quality control to ensure materials are available when needed and meet required specifications.",
    benefits: [
      "Streamlined procurement processes",
      "Improved inventory management",
      "Reduced material wastage and loss",
      "Enhanced traceability and documentation",
      "Cost optimization through efficient logistics"
    ],
    useCases: [
      "Construction project material coordination",
      "Industrial plant maintenance materials",
      "Large-scale infrastructure projects",
      "Warehouse and inventory management",
      "Vendor quality audits"
    ],
    tests: [
      "Material procurement and sourcing",
      "Inventory tracking systems",
      "Quality inspection at receipt",
      "Storage condition monitoring",
      "Material requisition management"
    ]
  },
  {
    id: "surveying",
    icon: Map,
    title: "Surveying",
    description: "Professional surveying services using advanced technology to provide accurate measurements for construction, land development, and infrastructure projects.",
    fullDescription: "Our surveying team uses modern equipment and techniques to provide precise land, boundary, and construction surveying services. From initial site assessment to final as-built surveys, we deliver accurate data that forms the foundation of successful projects.",
    benefits: [
      "Precise boundary determination",
      "Accurate topographic mapping",
      "Construction layout verification",
      "Volume calculations for earthworks",
      "As-built documentation"
    ],
    useCases: [
      "Land boundary surveys",
      "Construction stakeout and layout",
      "Topographic surveys",
      "Deformation monitoring",
      "Infrastructure mapping"
    ],
    tests: [
      "Boundary and title surveys",
      "Topographic surveys",
      "Construction layout",
      "Volume calculations",
      "Control network establishment"
    ]
  },
  {
    id: "instrumentation",
    icon: Gauge,
    title: "Instrumentation & Calibration",
    description: "Expert calibration and instrumentation services ensuring accuracy and compliance with industry standards and regulatory requirements.",
    fullDescription: "Our instrumentation and calibration services ensure that your measurement equipment operates with optimal accuracy. We provide comprehensive calibration, testing, and certification services for a wide range of industrial instruments and gauges.",
    benefits: [
      "Ensure measurement accuracy and reliability",
      "Compliance with industry standards",
      "Reduced measurement uncertainty",
      "Equipment longevity and performance",
      "Traceable calibration certificates"
    ],
    useCases: [
      "Pressure gauge calibration",
      "Temperature sensor verification",
      "Flow meter testing",
      "Electrical instrument calibration",
      "Industrial process instrumentation"
    ],
    tests: [
      "Pressure calibration",
      "Temperature calibration",
      "Electrical measurement",
      "Dimensional calibration",
      "Flow measurement verification"
    ]
  }
];

export default function ServicesPage() {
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
              Our Services
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive engineering testing and technical services tailored to meet the needs of modern industry
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      {services.map((service, serviceIndex) => (
        <section 
          key={service.id} 
          id={service.id}
          className={`py-20 ${serviceIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-xl flex items-center justify-center">
                    <service.icon className="text-[#1e3a8a]" size={32} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{service.title}</h2>
                </div>
                <p className="text-xl text-gray-600 mb-6">{service.description}</p>
                <p className="text-gray-600 mb-8 leading-relaxed">{service.fullDescription}</p>
                
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <CheckCircle2 className="text-[#f59e0b]" size={20} />
                    Key Benefits
                  </h3>
                  {service.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="text-[#1e3a8a] flex-shrink-0 mt-0.5" size={18} />
                      <span className="text-gray-600">{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Shield className="text-[#f59e0b]" size={24} />
                    Common Use Cases
                  </h3>
                  <ul className="space-y-3">
                    {service.useCases.map((useCase, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <ArrowRight className="text-[#1e3a8a] flex-shrink-0 mt-0.5" size={16} />
                        <span className="text-gray-600">{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#1e3a8a]/5 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Gauge className="text-[#1e3a8a]" size={24} />
                    Our Capabilities
                  </h3>
                  <ul className="space-y-3">
                    {service.tests.map((test, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Clock className="text-[#1e3a8a] flex-shrink-0 mt-0.5" size={16} />
                        <span className="text-gray-700">{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Process Section */}
      <section className="py-20 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-wider">Our Approach</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              How We Work
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Consultation", description: "We discuss your project requirements and objectives" },
              { step: "02", title: "Planning", description: "We develop a customized testing and inspection plan" },
              { step: "03", title: "Execution", description: "Our team conducts testing with precision and care" },
              { step: "04", title: "Reporting", description: "We deliver comprehensive reports with actionable insights" }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-[#f59e0b] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1e3a8a] to-[#1e40af]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Need Our Services?
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Contact us today for a free consultation and quote. Our team is ready to assist you.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#f59e0b] hover:bg-[#fbbf24] text-white font-semibold rounded-lg transition-all duration-200"
            >
              Get a Quote
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}