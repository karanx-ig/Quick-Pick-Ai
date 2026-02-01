'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { Bars3Icon, XMarkIcon, SparklesIcon, UserCircleIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../../contexts/AuthContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const { user, logout } = useAuth()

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
    { name: 'Price Compare', href: '/price-comparison' },
    { name: 'How it Works', href: '/how-it-works' },
    { name: 'About', href: '/about' },
  ]

  const handleNavigation = (href: string) => {
    router.push(href)
    setIsMenuOpen(false)
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLogout = async () => {
    try {
      await logout()
      setIsUserMenuOpen(false)
      router.push('/')
    } catch (error) {
      console.error('Logout error:', error)
    }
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
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-500 to-monitor-accent rounded-xl shadow-monitor-glow overflow-hidden p-1">
              <img 
                src="/LOGO.1.png" 
                alt="Smart-Buy AI Logo" 
                className="w-full h-full object-contain"
              />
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
            
            {/* Auth Section */}
            <div className="ml-4 pl-4 border-l border-monitor-border">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-primary-600/10 transition-colors"
                  >
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || 'User'}
                        className="w-8 h-8 rounded-full border border-monitor-border"
                      />
                    ) : (
                      <UserCircleIcon className="h-8 w-8 text-monitor-muted" />
                    )}
                    <span className="text-monitor-text font-medium">
                      {user.displayName || 'User'}
                    </span>
                  </button>

                  {/* User Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-monitor-card border border-monitor-border rounded-xl shadow-monitor-glow py-2">
                      <div className="px-4 py-2 border-b border-monitor-border">
                        <p className="text-sm font-medium text-monitor-text">
                          {user.displayName}
                        </p>
                        <p className="text-xs text-monitor-muted">
                          {user.email}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false)
                          handleNavigation('/profile')
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-monitor-muted hover:text-monitor-text hover:bg-monitor-surface transition-colors"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          setIsUserMenuOpen(false)
                          handleNavigation('/wishlist')
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-monitor-muted hover:text-monitor-text hover:bg-monitor-surface transition-colors"
                      >
                        Wishlist
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-monitor-error hover:bg-monitor-surface transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => handleNavigation('/login')}
                    className="text-monitor-muted hover:text-primary-400 font-medium transition-colors"
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={() => handleNavigation('/register')}
                    className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-xl transition-all duration-200 shadow-monitor-glow hover:shadow-monitor-glow hover:scale-105 active:scale-95"
                  >
                    Sign Up
                  </button>
                </div>
              )}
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
              
              {/* Mobile Auth Section */}
              <div className="pt-2 border-t border-monitor-border">
                {user ? (
                  <div className="space-y-2">
                    <div className="px-4 py-2">
                      <p className="text-sm font-medium text-monitor-text">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-monitor-muted">
                        {user.email}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsMenuOpen(false)
                        handleNavigation('/profile')
                      }}
                      className="w-full text-left px-4 py-3 text-monitor-muted hover:text-monitor-text hover:bg-primary-600/10 rounded-xl transition-colors"
                    >
                      Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-monitor-error hover:bg-primary-600/10 rounded-xl transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button 
                      onClick={() => handleNavigation('/login')}
                      className="w-full text-left px-4 py-3 text-monitor-muted hover:text-primary-400 hover:bg-primary-600/10 rounded-xl transition-colors"
                    >
                      Sign In
                    </button>
                    <button 
                      onClick={() => handleNavigation('/register')}
                      className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors"
                    >
                      Sign Up
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}