'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'

const Hero = () => (
  <section className="relative min-h-screen bg-white flex items-center overflow-hidden">
    {/* Clean background with subtle pattern */}
    <div className="absolute inset-0 opacity-[0.02]">
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230066CC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>
    </div>

    <div className="container mx-auto px-4 py-20 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Content */}
        <div className="text-left">
          <div className="mb-6">
            <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Professional Oral Care
            </span>
            <h1 className="text-5xl lg:text-6xl font-bold text-text leading-tight mb-6">
              Floss with <span className="text-primary">Power</span>.<br />
              Smile with <span className="text-medical">Confidence</span>.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-lg">
              Dentrax, where innovation meets oral care excellence. We are a proud creation of Gianta Ltd, specializing in groundbreaking oral care solutions. Elevate your smile and embrace a new standard of dental health with our flagship products - the FX3 Water Flosser and the TB3 Electric Toothbrush.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link href="/shop">
              <button className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all duration-200 cursor-pointer">
                Shop Now
              </button>
            </Link>
            <button
              onClick={() => {
                const element = document.getElementById('about-dentrax');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer"
            >
              Learn More
            </button>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-medical rounded-full"></div>
              <span>Clinically Proven</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>CE Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
              <span>30-Day Guarantee</span>
            </div>
          </div>
        </div>

        {/* Right side - Product Image */}
        <div className="relative">
          <div className="relative">
            {/* Main product image */}
            <div className="relative bg-gradient-to-br from-light to-white p-8 rounded-3xl shadow-2xl">
              <Image
                src="/images/Dentraxicon.png"
                alt="Dentrax Products"
                width={500}
                height={500}
                className="w-full h-auto object-contain"
                priority
              />

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-medical text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                New
              </div>

              <div className="absolute -bottom-4 -left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                Award Winning
              </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-medical/5 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div
          className="text-primary/60 hover:text-primary transition-colors cursor-pointer"
          onClick={() => {
            const element = document.getElementById('about-dentrax');
            element?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <ChevronDown className="w-8 h-8 mx-auto" />
        </div>
      </div>
    </div>
  </section>
)

export default Hero