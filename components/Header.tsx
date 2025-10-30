'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../app/contexts/CartContext'

interface HeaderProps {
  currentPage?: string
}

const Header = ({ currentPage = '' }: HeaderProps) => {
  const { getTotalItems, openCart } = useCart()

  return (
    <header className="relative bg-white/95 backdrop-blur-md shadow-lg border-b border-white/20 z-10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Dentrax
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/"
                className={`font-medium transition-colors ${
                  currentPage === 'home'
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                Home
              </Link>
              <Link
                href="/shop"
                className={`font-medium transition-colors ${
                  currentPage === 'shop'
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                Shop
              </Link>
              <Link
                href="/contact"
                className={`font-medium transition-colors ${
                  currentPage === 'contact'
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                Contact
              </Link>
            </nav>

            <button
              onClick={openCart}
              className="relative p-3 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 rounded-2xl transition-all duration-300 group"
            >
              <ShoppingCart className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
              {getTotalItems() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg"
                >
                  {getTotalItems()}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header