import { motion } from 'framer-motion'
import { Heart, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-saffron-500 rounded-full filter blur-3xl opacity-10"></div>
      <div className="relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-saffron-500 rounded-2xl flex items-center justify-center shadow-lg glow-primary">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">finreview</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Empowering every Indian with financial clarity through AI-powered assistance in English and हिंदी.
            </p>
            <p className="text-gray-400 text-sm">
              Built for Financial Literacy & Inclusion in India 🇮🇳
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block">
                  Home
                </a>
              </li>
              <li>
                <a href="/chat" className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block">
                  Ask AI
                </a>
              </li>
              <li>
                <a href="/education" className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block">
                  Learn
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block">
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 group">
                <Mail size={18} className="text-primary-400 group-hover:text-primary-300 transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">support@finreview.in</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <Phone size={18} className="text-primary-400 group-hover:text-primary-300 transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">+91 1800 FINREVIEW</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <MapPin size={18} className="text-primary-400 group-hover:text-primary-300 transition-colors" />
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <div className="flex items-center space-x-2 text-gray-400 text-sm mb-4 md:mb-0 group">
            <span>Made with</span>
            <Heart size={18} className="text-red-500 fill-current group-hover:scale-110 transition-transform duration-300" />
            <span>for India</span>
          </div>
          
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors duration-200 hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200 hover:underline">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200 hover:underline">
              Accessibility
            </a>
          </div>
        </motion.div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm mt-8">
          © 2024 finreview. All rights reserved. Empowering financial inclusion across India.
        </div>
      </div>
      </div>
    </footer>
  )
}

export default Footer
