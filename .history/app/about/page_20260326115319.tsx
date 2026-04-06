"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Users, Shield, CheckCircle2 } from "lucide-react";

const team = [
  {
    name: "Dr. Engineering Lead",
    position: "Managing Director",
    description: "Over 20 years of experience in engineering and technical services"
  },
  {
    name: "Technical Director",
    position: "Technical Operations",
    description: "Expert in material testing and quality assurance"
  },
  {
    name: "Operations Manager",
    position: "Project Management",
    description: "Specialized in managing large-scale industrial projects"
  },
  {
    name: "Laboratory Head",
    position: "Quality Control",
    description: "Certified expert in material analysis and testing"
  }
];

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We conduct all our operations with the highest ethical standards and transparency."
  },
  {
    icon: CheckCircle2,
    title: "Quality",
    description: "We are committed to delivering accurate and reliable results in every project."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with our clients to understand and meet their needs."
  },
  {
    icon: Heart,
    title: "Excellence",
    description: "We strive for continuous improvement in all aspects of our operations."
  }
];

export default function AboutPage() {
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
              About Accurate Testing
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your trusted partner for precision engineering and technical services in Nigeria
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#1e3a8a] font-semibold text-sm uppercase tracking-wider">Who We Are</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Leading Engineering Services Provider
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Accurate Testing is an established engineering and technical services company based in Lagos, Nigeria. 
                  Located in Paradise Estate, Ibeju Lekki, we have built a reputation for delivering high-quality 
                  testing, surveying, and instrumentation services across multiple industries.
                </p>
                <p>
                  Our team of experienced engineers and technical professionals is committed to providing accurate, 
                  reliable, and timely services that meet and exceed international standards. We leverage advanced 
                  technology and industry best practices to deliver solutions that help our clients achieve their goals.
                </p>
                <p>
                  Since our founding, we have served a diverse range of clients in Oil & Gas, Electrical, Healthcare, 
                  Construction, and Infrastructure sectors. Our commitment to quality and customer satisfaction has 
                  made us a preferred partner for both corporate clients and government contracts.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-[#1e3a8a]/5 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-[#1e3a8a] mb-2">15+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="bg-[#f59e0b]/5 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-[#f59e0b] mb-2">500+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="bg-[#f59e0b]/5 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-[#f59e0b] mb-2">50+</div>
                <div className="text-gray-600">Expert Engineers</div>
              </div>
              <div className="bg-[#1e3a8a]/5 rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold text-[#1e3a8a] mb-2">100%</div>
                <div className="text-gray-600">Client Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1e3a8a] font-semibold text-sm uppercase tracking-wider">Our Purpose</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              What Drives Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="text-[#1e3a8a]" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To deliver precise, reliable, and comprehensive engineering testing services that exceed client expectations, 
                contribute to infrastructure safety, and support Nigeria's development through technical excellence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-[#f59e0b]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Eye className="text-[#f59e0b]" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be the most trusted and preferred engineering testing services provider in Nigeria and West Africa, 
                recognized for our commitment to quality, innovation, and customer satisfaction.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-[#1e3a8a]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-[#1e3a8a]" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
              <p className="text-gray-600">
                Integrity, Quality, Collaboration, and Excellence guide everything we do. We are committed to 
                maintaining the highest standards in our services and relationships.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1e3a8a] font-semibold text-sm uppercase tracking-wider">Our Principles</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Core Values
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-[#1e3a8a]/10 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="text-[#1e3a8a]" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#f59e0b] font-semibold text-sm uppercase tracking-wider">Standards & Certifications</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
              Quality Assurance
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "ISO 9001:2015 Quality Management System",
              "ISO 17025 Laboratory Competence",
              "Industry Standard Testing Procedures"
            ].map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#1e293b] rounded-xl p-6 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-[#f59e0b]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="text-[#f59e0b]" size={24} />
                </div>
                <span className="text-white font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1e3a8a] font-semibold text-sm uppercase tracking-wider">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Our Expert Team
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="text-white" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 text-center">{member.name}</h3>
                <p className="text-[#1e3a8a] font-medium text-sm text-center mb-2">{member.position}</p>
                <p className="text-gray-600 text-sm text-center">{member.description}</p>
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
              Partner with Us
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Let us help you achieve your project goals with our expert engineering services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#f59e0b] hover:bg-[#fbbf24] text-white font-semibold rounded-lg transition-all duration-200"
              >
                Contact Us
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 hover:border-white text-white font-semibold rounded-lg transition-all duration-200"
              >
                Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}