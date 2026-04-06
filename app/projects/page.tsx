"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar, CheckCircle2 } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Lagos Port Expansion Material Testing",
    category: "Oil & Gas",
    description: "Comprehensive material testing for structural steel and concrete components in the port expansion project.",
    location: "Lagos, Nigeria",
    year: "2024",
    services: ["Material Testing", "Quality Control"],
    image: "port"
  },
  {
    id: 2,
    title: " Lekki-Epe Expressway Surveying",
    category: "Infrastructure",
    description: "Complete topographic surveying and boundary surveys for highway construction and land development.",
    location: "Lekki-Epe, Lagos",
    year: "2024",
    services: ["Surveying", "Material Testing"],
    image: "highway"
  },
  {
    id: 3,
    title: "Industrial Park Material Management",
    category: "Manufacturing",
    description: "End-to-end material management services for a large-scale industrial park development.",
    location: "Ibeju Lekki, Lagos",
    year: "2023",
    services: ["Material Management", "Quality Control"],
    image: "industrial"
  },
  {
    id: 4,
    title: "Power Plant Instrumentation",
    category: "Electrical",
    description: "Calibration and instrumentation services for a new gas-fired power generation facility.",
    location: "Ogun State, Nigeria",
    year: "2023",
    services: ["Instrumentation", "Calibration"],
    image: "power"
  },
  {
    id: 5,
    title: "Hospital Construction Testing",
    category: "Healthcare",
    description: "Material testing and quality assurance for a multi-specialty hospital construction project.",
    location: "Victoria Island, Lagos",
    year: "2023",
    services: ["Material Testing", "Quality Control"],
    image: "hospital"
  },
  {
    id: 6,
    title: "Oil Pipeline Inspection",
    category: "Oil & Gas",
    description: "Material testing and inspection services for oil pipeline installation and commissioning.",
    location: "Niger Delta, Nigeria",
    year: "2022",
    services: ["Material Testing", "Inspection"],
    image: "pipeline"
  }
];

const categories = ["All", "Oil & Gas", "Infrastructure", "Manufacturing", "Electrical", "Healthcare"];

export default function ProjectsPage() {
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
              Our Projects
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Showcasing our work in delivering precision engineering services across Nigeria
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1e3a8a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Projects Completed" },
              { value: "15+", label: "Years Experience" },
              { value: "100+", label: "Satisfied Clients" },
              { value: "50+", label: "Expert Professionals" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of successful projects across various industries
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  index === 0
                    ? "bg-[#1e3a8a] text-white"
                    : "bg-white text-gray-700 hover:bg-[#1e3a8a] hover:text-white border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-[#1e3a8a]/20 to-[#1e3a8a]/5 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[#1e3a8a]/5 group-hover:bg-[#1e3a8a]/10 transition-colors"></div>
                  <div className="w-20 h-20 bg-white/80 rounded-full flex items-center justify-center">
                    <div className="w-12 h-12 bg-[#1e3a8a] rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{project.id}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-[#1e3a8a]">{project.category}</span>
                    <span className="text-sm text-gray-500">{project.year}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#1e3a8a] transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4">{project.description}</p>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <MapPin size={16} />
                    {project.location}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us for Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#1e3a8a] font-semibold text-sm uppercase tracking-wider">Why Partner With Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Excellence in Every Project
              </h2>
              <p className="text-gray-600 mb-8">
                We bring together expertise, technology, and commitment to deliver outstanding results on every project we undertake.
              </p>

              <div className="space-y-4">
                {[
                  "Experienced team of qualified engineers and technicians",
                  "State-of-the-art testing and inspection equipment",
                  "Comprehensive quality management system",
                  "Timely delivery and competitive pricing",
                  "Strong track record across multiple industries"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-[#f59e0b] flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { number: "98%", label: "On-Time Delivery" },
                { number: "100%", label: "Client Satisfaction" },
                { number: "500+", label: "Projects" },
                { number: "50+", label: "Industries Served" }
              ].map((stat, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-[#1e3a8a] mb-2">{stat.number}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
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
              Start Your Project
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Let us help you achieve success with our professional engineering services.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#f59e0b] hover:bg-[#fbbf24] text-white font-semibold rounded-lg transition-all duration-200"
            >
              Contact Us Today
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}