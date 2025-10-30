'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Eye, FileText, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Header from '../../components/Header'
import { CartSidebar } from '../components/CartSidebar'

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <Header />

      {/* Header */}
      <section className="py-24 bg-gradient-to-r from-primary via-secondary to-primary relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Privacy <span className="text-white/90">Policy</span>
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your personal information.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <p className="text-gray-600 text-center">
                <strong>Last updated:</strong> October 30, 2025
              </p>
            </motion.div>

            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-text">Introduction</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">
                At Dentrax, we are committed to protecting your privacy and ensuring the security of your personal information.
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website,
                products, and services.
              </p>
              <p className="text-gray-700 leading-relaxed">
                By using our services, you agree to the collection and use of information in accordance with this policy.
                We will not use or share your information with anyone except as described in this Privacy Policy.
              </p>
            </motion.div>

            {/* Information We Collect */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-text">Information We Collect</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-text mb-3">Personal Information</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We may collect personal information that you provide directly to us, such as:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-3 space-y-2 ml-4">
                    <li>Name and contact information (email, phone number)</li>
                    <li>Billing and shipping addresses</li>
                    <li>Payment information</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-text mb-3">Usage Information</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We automatically collect certain information about your device and usage of our services:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 mt-3 space-y-2 ml-4">
                    <li>IP address and location information</li>
                    <li>Browser type and version</li>
                    <li>Pages visited and time spent on our site</li>
                    <li>Device information and screen resolution</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* How We Use Your Information */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-text">How We Use Your Information</h2>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">We use the information we collect for various purposes, including:</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl">
                  <h4 className="font-semibold text-text mb-3">Service Provision</h4>
                  <p className="text-gray-700 text-sm">To provide, maintain, and improve our products and services</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl">
                  <h4 className="font-semibold text-text mb-3">Communication</h4>
                  <p className="text-gray-700 text-sm">To communicate with you about updates, support, and marketing</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl">
                  <h4 className="font-semibold text-text mb-3">Security</h4>
                  <p className="text-gray-700 text-sm">To protect against fraud and ensure platform security</p>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl">
                  <h4 className="font-semibold text-text mb-3">Legal Compliance</h4>
                  <p className="text-gray-700 text-sm">To comply with legal obligations and protect our rights</p>
                </div>
              </div>
            </motion.div>

            {/* Data Security */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-text">Data Security</h2>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                We implement appropriate technical and organizational security measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Lock className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-sm font-semibold">Encryption</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-sm font-semibold">Access Control</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="w-8 h-8 bg-medical rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-sm font-semibold">Regular Audits</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Us */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-gradient-to-r from-primary to-secondary rounded-3xl shadow-xl p-8 md:p-12 text-center text-white"
            >
              <h2 className="text-3xl font-bold mb-6">Questions About Privacy?</h2>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                If you have any questions about this Privacy Policy or our data practices,
                please don't hesitate to contact us.
              </p>
              <Link href="/contact">
                <button className="bg-white text-primary px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Contact Us
                </button>
              </Link>
            </motion.div>

            {/* Back to Home */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center mt-16"
            >
              <Link href="/">
                <button className="bg-gradient-to-r from-gray-600 to-gray-800 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3">
                  <ArrowLeft className="w-5 h-5" />
                  Back to Home
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      <CartSidebar />
    </div>
  )
}

export default PrivacyPolicy