"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Linkedin as LinkedIn, Twitter as TwitterIcon, Facebook as FacebookIcon, Instagram as InstagramIcon } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const services = [
  { name: "Material Testing", href: "/services#material-testing" },
  { name: "Material Management", href: "/services#material-management" },
  { name: "Surveying", href: "/services#surveying" },
  { name: "Instrumentation & Calibration", href: "/services#instrumentation" },
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#1e3a8a] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AT</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">Accurate Testing</span>
                <span className="text-gray-400 text-sm">Engineering Services</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted partner for precision engineering and technical services. 
              We deliver excellence in material testing, surveying, and instrumentation 
              across multiple industries.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-[#1e3a8a]/50 hover:bg-[#1e3a8a] rounded-lg flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#f59e0b] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-[#f59e0b] transition-colors text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-[#f59e0b] flex-shrink-0 mt-0.5" size={18} />
                <span className="text-gray-400 text-sm">
                  Paradise Estate,<br />
                  Ibeju Lekki,<br />
                  Lagos, Nigeria
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-[#f59e0b] flex-shrink-0" size={18} />
                <a href="tel:+234XXX" className="text-gray-400 hover:text-[#f59e0b] transition-colors text-sm">
                  +234 XXX XXXX XXX
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-[#f59e0b] flex-shrink-0" size={18} />
                <a href="mailto:info@accuratetesting.com" className="text-gray-400 hover:text-[#f59e0b] transition-colors text-sm">
                  info@accuratetesting.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="text-[#f59e0b] flex-shrink-0" size={18} />
                <span className="text-gray-400 text-sm">
                  Mon - Fri: 8:00 AM - 6:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Accurate Testing. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-[#f59e0b] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-[#f59e0b] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-[#f59e0b] transition-colors">
                Quality Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}