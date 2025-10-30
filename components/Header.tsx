'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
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
              <Image 
                src="/images/Dentraxlogo.webp" 
                alt="Dentrax Logo" 
                width={150} 
                height={40}
                className="h-10 w-auto transition-transform duration-200 group-hover:scale-105"
                priority
              />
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
              className="relative p-3 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 active:from-primary/30 active:to-secondary/30 active:scale-95 rounded-2xl transition-all duration-200 group shadow-md hover:shadow-lg"
              aria-label="Open shopping cart"
            >
              <ShoppingCart className="w-6 h-6 text-primary group-hover:scale-105 group-active:scale-100 transition-transform duration-200" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header