"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, 
  CheckCircle2, 
  Shield, 
  TrendingUp, 
  Users, 
  Clock,
  Beaker,
  Package,
  Map,
  Gauge,
  Zap,
  Building2,
  Heart,
  ChevronRight,
  Factory
} from "lucide-react";

const services = [
  {
    icon: Beaker,
    title: "Material Testing",
    description: "Comprehensive laboratory and field testing services for construction materials, metals, and composites.",
    href: "/services#material-testing"
  },
  {
    icon: Package,
    title: "Material Management",
    description: "End-to-end management of materials including procurement, tracking, and quality control.",
    href: "/services#material-management"
  },
  {
    icon: Map,
    title: "Surveying",
    description: "Professional land, boundary, and construction surveying services using advanced technology.",
    href: "/services#surveying"
  },
  {
    icon: Gauge,
    title: "Instrumentation",
    description: "Calibration and instrumentation services ensuring accuracy and compliance with standards.",
    href: "/services#instrumentation"
  }
];

const industries = [
  {
    icon: Factory,
    title: "Oil & Gas",
    description: "Testing and inspection services for upstream, midstream, and downstream operations."
  },
  {
    icon: Zap,
    title: "Electrical",
    description: "Quality assurance and testing solutions for electrical infrastructure and installations."
  },
  {
    icon: Building2,
    title: "Construction",
    description: "Comprehensive testing and surveying for building and infrastructure projects."
  },
  {
    icon: Heart,
    title: "Healthcare",
    description: "Specialized engineering services for medical facilities and equipment."
  }
];

const whyChooseUs = [
  {
    icon: Shield,
    title: "Industry Certified",
    description: "Our team holds relevant certifications and adheres to international standards."
  },
  {
    icon: TrendingUp,
    title: "Proven Expertise",
    description: "Years of experience delivering reliable solutions across multiple sectors."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Skilled professionals with deep technical knowledge and practical experience."
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Committed to delivering projects on schedule without compromising quality."
  }
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "15+", label: "Years Experience" },
  { value: "50+", label: "Expert Engineers" },
  { value: "100%", label: "Client Satisfaction" }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a]">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px),
                             radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        {/* Animated gradient orbs */}
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-32 w-96 h-96 bg-[#3b82f6] rounded-full blur-[128px] opacity-30"
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#f59e0b] rounded-full blur-[128px] opacity-30"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-[#f59e0b]/20 text-[#f59e0b] rounded-full text-sm font-medium mb-6">
              Engineering Excellence in Nigeria
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Precision. Reliability.{""}
            <span className="text-[#f59e0b]"> Excellence</span>
            <br />in Engineering Testing
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10"
          >
            Your trusted partner for material testing, surveying, and instrumentation services. 
            Delivering accurate results and professional solutions across Nigeria's industrial sectors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#f59e0b] hover:bg-[#fbbf24] text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-[#f59e0b]/25"
            >
              Get a Quote
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 hover:border-white/50 text-white font-semibold rounded-lg transition-all duration-200"
            >
              Our Services
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1e3a8a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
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

      {/* About Brief Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#1e3a8a] font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Trusted Engineering Solutions in Lagos
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Accurate Testing is a leading engineering and technical services company based in Lagos, Nigeria. 
                Located in Paradise Estate, Ibeju Lekki, we specialize in delivering high-quality testing, 
                surveying, and instrumentation services to various industries.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our commitment to precision, reliability, and excellence has made us a preferred partner 
                for corporate clients and government contracts across Nigeria.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#1e3a8a] font-semibold hover:gap-3 transition-all"
              >
                Learn More <ChevronRight size={20} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-gray-100 rounded-2xl p-6 text-center">
                <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Beaker className="text-[#1e3a8a]" size={32} />
                </div>
                <h3 className="font-semibold text-gray-900">Material Testing</h3>
              </div>
              <div className="bg-gray-100 rounded-2xl p-6 text-center mt-8">
                <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Map className="text-[#1e3a8a]" size={32} />
                </div>
                <h3 className="font-semibold text-gray-900">Surveying</h3>
              </div>
              <div className="bg-gray-100 rounded-2xl p-6 text-center">
                <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gauge className="text-[#1e3a8a]" size={32} />
                </div>
                <h3 className="font-semibold text-gray-900">Instrumentation</h3>
              </div>
              <div className="bg-gray-100 rounded-2xl p-6 text-center mt-8">
                <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="text-[#1e3a8a]" size={32} />
                </div>
                <h3 className="font-semibold text-gray-900">Material Management</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1e3a8a] font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Comprehensive Engineering Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-[#1e3a8a]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#1e3a8a] transition-colors">
                  <service.icon className="text-[#1e3a8a] group-hover:text-white transition-colors" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1 text-[#1e3a8a] font-medium text-sm hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1e3a8a] font-semibold text-sm uppercase tracking-wider">Industries We Serve</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Serving Diverse Sectors
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-100 hover:border-[#1e3a8a]/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#f59e0b]/10 rounded-lg flex items-center justify-center mb-4">
                  <industry.icon className="text-[#f59e0b]" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{industry.title}</h3>
                <p className="text-gray-600 text-sm">{industry.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              The Accurate Testing Advantage
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#1e293b] rounded-xl p-6 hover:bg-[#1e3a8a]/20 transition-colors"
              >
                <div className="w-12 h-12 bg-[#f59e0b]/10 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="text-[#f59e0b]" size={24} />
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
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Contact us today for a free consultation and quote. Our team of experts is ready to assist you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#f59e0b] hover:bg-[#fbbf24] text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg"
              >
                Contact Us
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 hover:border-white text-white font-semibold rounded-lg transition-all duration-200"
              >
                View Our Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Quality Assurance & Compliance
              </h2>
              <p className="text-gray-600 mb-8">
                We are committed to maintaining the highest standards of quality and compliance in all our operations. 
                Our processes are designed to meet and exceed international standards.
              </p>
              <div className="space-y-4">
                {[
                  "ISO 9001:2015 Quality Management System",
                  "Industry-standard testing procedures",
                  "Regular equipment calibration and maintenance",
                  "Comprehensive documentation and reporting",
                  "Continuous improvement initiatives"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="text-[#f59e0b] flex-shrink-0" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Testing Accuracy", value: "99.9%" },
                  { label: "On-Time Delivery", value: "98%" },
                  { label: "Client Retention", value: "95%" },
                  { label: "Compliance Rate", value: "100%" }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                    <div className="text-3xl font-bold text-[#1e3a8a] mb-1">{stat.value}</div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
