'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import Link from 'next/link'

const faqs = [
  {
    question: 'Is it safe for braces and implants?',
    answer: 'Yes, the FX3 is designed for all dental conditions. Its adjustable pressure modes ensure gentle yet effective cleaning around braces, implants, and other dental work.'
  },
  {
    question: 'Can I use mouthwash in the tank?',
    answer: 'Yes, diluted mouthwash solutions are safe to use. We recommend diluting concentrated mouthwash 1:1 with water for optimal performance and to prevent nozzle clogging.'
  },
  {
    question: 'Is the product waterproof?',
    answer: 'All Dentrax devices are IPX7 certified, meaning they are fully waterproof and safe to use in the shower or clean under running water.'
  },
  {
    question: 'How often should I replace the nozzle or brush head?',
    answer: 'For best results and hygiene, we recommend replacing nozzles every 3-6 months, and brush heads every 3 months, or sooner if you notice wear.'
  },
  {
    question: 'What is the warranty period?',
    answer: 'Dentrax products come with a 1-year manufacturer warranty covering defects in materials and workmanship. Extended warranty options are available.'
  },
  {
    question: 'Can I travel with my Dentrax device?',
    answer: 'Absolutely! Our devices are travel-friendly with long battery life and compact designs. The TB3 Light comes with a travel case for convenience.'
  }
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-slate-100">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-accent to-blue-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <HelpCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Got Questions? We've Got Answers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to the most frequently asked questions about Dentrax products
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="mb-4"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6 text-left focus:outline-none focus:ring-2 focus:ring-accent/50"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-gray-500 flex-shrink-0" />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="bg-gray-50 rounded-b-2xl px-6 pb-6 mt-1">
                      <p className="text-gray-700 leading-relaxed pt-2">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">Still have questions?</p>
          <Link href="/contact">
            <button className="bg-gradient-to-r from-accent to-blue-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              Contact Support
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ