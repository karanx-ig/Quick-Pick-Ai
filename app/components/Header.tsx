'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Bars3Icon, XMarkIcon, SparklesIcon } from '@heroicons/react/24/outline'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Categories', href: '/categories' },
    { name: 'How it Works', href: '/how-it-works' },
    { name: 'About', href: '/about' },
  ]

  const handleNavigation = (href: string) => {
    router.push(href)
    setIsMenuOpen(false)
  }

  const isActive = (href: string) => {
    return pathname === href
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-monitor-surface/95 backdrop-blur-lg shadow-dark-soft border-b border-monitor-border' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => handleNavigation('/')}
            className="flex items-center space-x-2 hover:scale-105 transition-transform duration-200"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-500 to-monitor-accent rounded-xl shadow-monitor-glow">
              <SparklesIcon className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-monitor-accent bg-clip-text text-transparent">
                Smart-Buy AI
              </h1>
              <p className="text-xs text-monitor-muted -mt-1">Intelligent Shopping</p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.href)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-primary-600/20 text-primary-400 shadow-monitor-glow'
                    : 'text-monitor-muted hover:text-primary-400 hover:bg-primary-600/10'
                }`}
              >
                {item.name}
              </button>
            ))}
            <div className="ml-4 pl-4 border-l border-monitor-border">
              <button 
                onClick={() => handleNavigation('/')}
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-xl transition-all duration-200 shadow-monitor-glow hover:shadow-monitor-glow hover:scale-105 active:scale-95"
              >
                Get Started
              </button>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-monitor-muted hover:text-primary-400 hover:bg-primary-600/10 rounded-lg transition-colors"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-7 w-7" />
              ) : (
                <Bars3Icon className="h-7 w-7" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-slide-down">
            <div className="px-2 pt-2 pb-4 space-y-2 bg-monitor-surface/95 backdrop-blur-lg rounded-2xl mt-2 shadow-dark-medium border border-monitor-border">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.href)}
                  className={`block w-full text-left px-4 py-3 rounded-xl transition-colors font-medium ${
                    isActive(item.href)
                      ? 'bg-primary-600/20 text-primary-400'
                      : 'text-monitor-muted hover:text-primary-400 hover:bg-primary-600/10'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-2 border-t border-monitor-border">
                <button 
                  onClick={() => handleNavigation('/')}
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}