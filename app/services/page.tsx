"use client";

import { motion } from "framer-motion";
import { Search, Activity, RotateCcw, Zap, Flame, Ruler, Droplets, ArrowRight, CheckCircle2, Clock, Shield, Gauge } from "lucide-react";
import Image from 'next/image';

const services = [
  {
    id: "pipeline-leak-detection",
    icon: Search,
    title: "Pipeline Leak Detection & Ultrasonic Systems",
    description: "Advanced ultrasonic technology for detecting leaks in pipelines and performing acoustic inspections in industrial environments.",
    fullDescription: "Our ultrasonic systems use high-frequency sound waves to detect leaks, corrosion, and anomalies in pipelines. We provide handheld ultrasonic devices, acoustic leak detection equipment, and comprehensive inspection services for oil & gas, industrial plants, and water systems.",
    benefits: [
      "Early leak detection prevents costly downtime",
      "Non-invasive inspection methods",
      "Real-time monitoring capabilities",
      "High accuracy in various environments",
      "Reduces maintenance costs"
    ],
    useCases: [
      "Oil and gas pipeline inspection",
      "Water main leak detection",
      "Industrial plant maintenance",
      "Aerospace component testing",
      "Pressure vessel inspection"
    ],
    capabilities: [
      "Ultrasonic thickness measurement",
      "Acoustic leak detection",
      "Pipeline scanning",
      "Weld inspection",
      "Corrosion mapping"
    ],
    images: [
      { url: "https://media.fluke.com/1f418ee2-a000-44ea-b1cf-b19a017e6354_original__size.jpg", caption: "Ultrasonic leak detection in industrial pipeline" },
      { url: "https://media.fluke.com/ff7c3571-c0c7-450f-8df7-b2ad012e5885_original__size.jpg", caption: "Technician performing acoustic leak detection on pipeline" },
      { url: "https://media.fluke.com/1cec52a7-c735-40e8-8cb8-b2e6012b38f9_original__size.jpg", caption: "Fluke ii905 Acoustic Imager scanning for leaks" },
      { url: "https://media.fluke.com/655ed543-e6ac-41a3-bba0-b2ad013fce06_original__size.jpg", caption: "Pipeline inspection with ultrasonic sensor equipment" }
    ]
  },
  {
    id: "equipment-condition-monitoring",
    icon: Activity,
    title: "Equipment Condition Monitoring & Vibration Testing",
    description: "Comprehensive vibration analysis and condition monitoring to assess machinery health and prevent failures.",
    fullDescription: "We offer advanced vibration testing and condition monitoring services using sensors and analyzers to detect imbalances, misalignment, and wear in rotating machinery. Our predictive maintenance approach helps prevent unexpected breakdowns.",
    benefits: [
      "Predictive maintenance reduces downtime",
      "Early detection of equipment issues",
      "Extended machinery lifespan",
      "Cost-effective maintenance planning",
      "Improved operational efficiency"
    ],
    useCases: [
      "Motor and pump monitoring",
      "Gearbox condition assessment",
      "Bearing health analysis",
      "Compressor vibration testing",
      "Turbine rotor inspection"
    ],
    capabilities: [
      "Vibration analysis",
      "Ultrasound testing",
      "Thermal imaging",
      "Oil analysis",
      "Motor current analysis"
    ],
    images: [
      { url: "https://media.fluke.com/01c86791-321a-49be-ad35-b108002e4564_original__size.jpg", caption: "Vibration analysis on industrial motor" },
      { url: "https://media.fluke.com/a196d6bd-404b-465b-a989-b108002e45e8_original__size.jpg", caption: "Condition monitoring sensors mounted on pump" },
      { url: "https://media.fluke.com/563acbd0-b88f-42bb-9215-b108002e4581_original__size.jpg", caption: "Technician using vibration analyzer in factory" }
    ]
  },
  {
    id: "dynamic-balancing",
    icon: RotateCcw,
    title: "Dynamic Balancing (Rotors, Shafts, Bearings)",
    description: "Precision balancing services for rotors, shafts, and bearings to eliminate vibrations and ensure smooth operation.",
    fullDescription: "Our dynamic balancing services correct imbalances in rotating components using advanced balancing machines. We handle rotors, shafts, and bearings for turbines, fans, and industrial machinery to improve performance and reduce wear.",
    benefits: [
      "Eliminates harmful vibrations",
      "Improves equipment efficiency",
      "Extends bearing life",
      "Reduces energy consumption",
      "Enhances operational safety"
    ],
    useCases: [
      "Turbine rotor balancing",
      "Fan impeller balancing",
      "Shaft alignment",
      "Motor rotor balancing",
      "Pump impeller balancing"
    ],
    capabilities: [
      "Single-plane balancing",
      "Two-plane balancing",
      "High-speed balancing",
      "On-site balancing",
      "Balancing machine calibration"
    ],
    images: [
      { url: "https://tnsmachines.com/wp-content/uploads/2020/01/Probal-510DL-Dynamic-Driveshaft-Balancer-1.jpg", caption: "Rotor balancing on industrial machine" },
      { url: "https://www.schenck-rotec.com/fileadmin/_processed_/f/8/csm_Schenck-Rotec_Drive-Shafts_RBRQL_1_0b0b5e27a1.jpg", caption: "Shaft dynamic balancing in workshop" },
      { url: "https://www.mbs-balance.com/wp-content/uploads/2024/01/on-site-balancing-service-1.jpg", caption: "Balancing weights added to turbine rotor" }
    ]
  },
  {
    id: "non-destructive-testing",
    icon: Zap,
    title: "Non-Destructive Testing (NDT)",
    description: "Comprehensive NDT services including ultrasonic, radiographic, magnetic particle, and PMI testing for material integrity.",
    fullDescription: "We perform various non-destructive testing methods to inspect welds, components, and materials without causing damage. Our NDT services ensure structural integrity and compliance in industrial applications.",
    benefits: [
      "Non-invasive inspection",
      "Accurate defect detection",
      "Cost-effective quality assurance",
      "Compliance with standards",
      "Detailed inspection reports"
    ],
    useCases: [
      "Weld inspection",
      "Pipeline integrity testing",
      "Aerospace component inspection",
      "Pressure vessel examination",
      "Material composition verification"
    ],
    capabilities: [
      "Ultrasonic testing (UT)",
      "Radiographic testing (RT)",
      "Magnetic particle testing (MPT)",
      "Positive material identification (PMI)",
      "Eddy current testing"
    ],
    images: [
      { url: "https://www.uesystems.com/wp-content/uploads/2022/10/Bearing-Inspection-Lubrication-Image-1.jpg", caption: "Ultrasonic weld inspection probe" },
      { url: "https://www.spectro.com/fileadmin/user_upload/products/mobile-metal-analyzer/spectrotest/spectrotest-mobile-metal-analyzer.jpg", caption: "Radiographic testing of pipeline weld" },
      { url: "https://media.thermofisher.com/images/2023/12/oes-quick-guide-fig-1.jpg", caption: "Magnetic particle crack detection" }
    ]
  },
  {
    id: "oes",
    icon: Flame,
    title: "OES (Optical Emission Spectroscopy)",
    description: "Metal analysis using optical emission spectroscopy to determine composition and identify alloys accurately.",
    fullDescription: "Our OES services analyze metal samples by exciting them with electrical sparks and measuring the emitted light spectra. This provides precise elemental composition for quality control and material verification.",
    benefits: [
      "Rapid alloy identification",
      "Accurate elemental analysis",
      "Trace element detection",
      "Non-destructive testing",
      "Compliance verification"
    ],
    useCases: [
      "Steel composition analysis",
      "Aluminum alloy verification",
      "Scrap metal sorting",
      "Weld material inspection",
      "Incoming material quality control"
    ],
    capabilities: [
      "Spark OES analysis",
      "Arc OES analysis",
      "Carbon and sulfur determination",
      "Trace element analysis",
      "Alloy grade identification"
    ],
    images: [
      { url: "https://www.spectro.com/fileadmin/user_upload/products/optical-emission-spectroscopy/arc-spark-stationary-oes/working-principle-arc-spark-oes.jpg", caption: "Spark emission from metal surface in OES" },
      { url: "https://www.spectro.com/fileadmin/user_upload/products/mobile-metal-analyzer/spectrotest/spectrotest-mobile-metal-analyzer.jpg", caption: "OES spectrometer analyzing metal sample" },
      { url: "https://media.thermofisher.com/images/2023/12/oes-quick-guide-fig-1.jpg", caption: "Optical emission spectroscopy equipment in lab" }
    ]
  },
  {
    id: "dimensional-measurements",
    icon: Ruler,
    title: "Dimensional Measurements (Precision Metrology)",
    description: "High-precision dimensional measurements using CMMs and laser scanning for accurate part inspection and quality control.",
    fullDescription: "We provide precision metrology services using coordinate measuring machines (CMMs) and laser scanners to measure dimensions, shapes, and tolerances of components. Our services ensure manufacturing accuracy and quality.",
    benefits: [
      "High-precision measurements",
      "GD&T verification",
      "Reverse engineering support",
      "Quality control documentation",
      "First article inspection"
    ],
    useCases: [
      "Automotive part inspection",
      "Aerospace component measurement",
      "Medical device verification",
      "Mold and die inspection",
      "Large component scanning"
    ],
    capabilities: [
      "CMM inspection",
      "Laser scanning",
      "3D metrology",
      "Surface finish measurement",
      "Dimensional analysis"
    ],
    images: [
      { url: "https://www.keyence.com/measure-sys/cmm/img/xm-series-01.jpg", caption: "CMM measuring automotive part" },
      { url: "https://www.zeiss.com/metrology/us/systems/cmms/vmms/o-inspect/_jcr_content/root/responsivegrid/teaser.coreimg.jpeg/1693324800000/o-inspect-multisensor-cmm.jpeg", caption: "Laser scanning large industrial component" },
      { url: "https://media.fluke.com/563acbd0-b88f-42bb-9215-b108002e4581_original__size.jpg", caption: "3D metrology on turbine blade" }
    ]
  },
  {
    id: "hydrostatic-pressure-testing",
    icon: Droplets,
    title: "Hydrostatic Pressure Testing",
    description: "Pressure testing of pipelines and vessels using water to verify integrity and detect leaks under operational conditions.",
    fullDescription: "Our hydrostatic pressure testing services pressurize pipelines and pressure vessels with water to check for leaks and structural integrity. This ensures safety and compliance in industrial and municipal applications.",
    benefits: [
      "Leak detection and prevention",
      "Structural integrity verification",
      "Safety assurance",
      "Regulatory compliance",
      "Detailed testing reports"
    ],
    useCases: [
      "Pipeline commissioning",
      "Pressure vessel testing",
      "Water main inspection",
      "Fire suppression systems",
      "Heat exchanger testing"
    ],
    capabilities: [
      "Hydrostatic pressure testing",
      "Leak rate measurement",
      "Pressure vessel inspection",
      "Pipeline integrity testing",
      "Test equipment calibration"
    ],
    images: [
      { url: "https://whatispiping.com/wp-content/uploads/2023/10/Hydrostatic-Test-of-Pipelines.jpg", caption: "Hydrostatic pressure testing pipeline setup" },
      { url: "https://www.esders.com/wp-content/uploads/2020/09/pressure-tests-on-water-pipelines.jpg", caption: "Pipe filled with water under high pressure" },
      { url: "https://seswater.ie/wp-content/uploads/2023/09/pipeline-pressure-testing.jpg", caption: "Technician monitoring pressure gauge during test" }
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

                {service.images && (
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Images</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {service.images.map((img, i) => (
                        <div key={i} className="relative">
                          <Image src={img.url} alt={img.caption} width={400} height={192} className="w-full h-48 object-cover rounded-lg shadow-md" />
                          <p className="text-sm text-gray-600 mt-2">{img.caption}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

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
                    {service.capabilities.map((capability, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Clock className="text-[#1e3a8a] flex-shrink-0 mt-0.5" size={16} />
                        <span className="text-gray-700">{capability}</span>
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