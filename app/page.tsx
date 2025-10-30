'use client'

import Hero from '../components/Hero'
import AboutDentrax from '../components/AboutDentrax'
import ProductLine from '../components/ProductLine'
import ProductShowcase from '../components/ProductShowcase'
import DesignFocus from '../components/DesignFocus'
import Benefits from '../components/Benefits'
import HowItWorks from '../components/HowItWorks'
import TechnicalSpecs from '../components/TechnicalSpecs'
import Testimonials from '../components/Testimonials'
import Sustainability from '../components/Sustainability'
import FAQ from '../components/FAQ'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { CartSidebar } from './components/CartSidebar'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header currentPage="home" />
      <Hero />
      <AboutDentrax />
      <ProductLine />
      <ProductShowcase />
      <DesignFocus />
      <Benefits />
      <HowItWorks />
      <TechnicalSpecs />
      <Testimonials />
      <Sustainability />
      <FAQ />
      <CTASection />
      <Footer />
      <CartSidebar />
    </div>
  )
}