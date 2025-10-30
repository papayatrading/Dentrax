'use client'

import { motion } from 'framer-motion'
import { Droplet, Target, Zap, Smile } from 'lucide-react'

const steps = [
  { icon: Droplet, title: 'Fill', desc: 'Add water to the tank.' },
  { icon: Target, title: 'Aim', desc: 'Position the nozzle.' },
  { icon: Zap, title: 'Floss', desc: 'Activate and floss.' },
  { icon: Smile, title: 'Smile', desc: 'Enjoy clean teeth.' },
]

const HowItWorks = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-4xl font-bold text-center mb-12"
      >
        How It Works
      </motion.h2>
      <div className="flex flex-col md:flex-row justify-center items-center gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="text-center"
          >
            <step.icon className="mx-auto text-accent mb-4" size={64} />
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p>{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default HowItWorks