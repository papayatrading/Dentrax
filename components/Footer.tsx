import { Instagram, Facebook } from 'lucide-react'
import Link from 'next/link'

const Footer = () => (
  <footer className="bg-gray-900 text-white py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Brand */}
        <div className="md:col-span-2">
          <h3 className="text-2xl font-bold mb-4">Dentrax</h3>
          <p className="text-gray-400 mb-6">Engineered for confident smiles.</p>
          <p className="text-sm text-gray-500">
            Premium oral-care brand from Papaya Trading, combining medical-grade engineering with minimalist design.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#about-dentrax" className="text-gray-400 hover:text-white transition-colors">About</a></li>
            <li><a href="#products" className="text-gray-400 hover:text-white transition-colors">Products</a></li>
            <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Support</Link></li>
            <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Social & Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Connect</h4>
          <div className="flex gap-4 mb-6">
            <a href="https://dentraxjo.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              🌐 Website
            </a>
            <a href="mailto:info@papayatrading.com" className="text-gray-400 hover:text-white transition-colors">
              ✉️ Email
            </a>
            <a href="tel:+962798055229" className="text-gray-400 hover:text-white transition-colors">
              📞 Phone
            </a>
          </div>
          <div className="text-sm text-gray-500">
            <p>Papaya Trading</p>
            <p>Amman, Jordan</p>
            <p>+962 7 9805 5229</p>
            <p>info@papayatrading.com</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 text-center">
        <p className="text-gray-500">&copy; 2025 Papaya Trading. All rights reserved.</p>
      </div>
    </div>
  </footer>
)

export default Footer