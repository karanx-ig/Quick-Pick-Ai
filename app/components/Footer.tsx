'use client'

import { useRouter } from 'next/navigation'
import { 
  SparklesIcon,
  HeartIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon
} from '@heroicons/react/24/outline'

export default function Footer() {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    if (path.startsWith('#') || path.startsWith('http')) {
      return // Skip navigation for hash links and external links
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }
  const footerLinks = {
    product: [
      { name: 'How it Works', href: '/how-it-works' },
      { name: 'Categories', href: '/categories' },
      { name: 'Price Compare', href: '/price-comparison' },
      { name: 'AI Technology', href: '#' },
      { name: 'Pricing', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Blog', href: '#' },
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
    categories: [
      { name: 'Electronics', href: '/categories' },
      { name: 'Fashion', href: '/categories' },
      { name: 'Home & Kitchen', href: '/categories' },
      { name: 'Sports & Fitness', href: '/categories' },
    ]
  }

  const socialLinks = [
    { name: 'Twitter', href: '#', icon: '🐦' },
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'Instagram', href: '#', icon: '📸' },
    { name: 'YouTube', href: '#', icon: '📺' },
  ]

  return (
    <footer className="bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card text-monitor-text border-t border-monitor-border">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary-500 to-monitor-accent rounded-xl shadow-monitor-glow">
                <SparklesIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-monitor-text to-primary-300 bg-clip-text text-transparent">
                  Smart-Buy AI
                </h3>
                <p className="text-monitor-muted text-sm">Intelligent Shopping</p>
              </div>
            </div>
            <p className="text-monitor-muted mb-6 leading-relaxed">
              Revolutionizing online shopping in India through the power of artificial intelligence. 
              Make smarter purchasing decisions with transparent, AI-driven recommendations.
            </p>
            <div className="flex items-center space-x-2 text-primary-400">
              <HeartIcon className="h-5 w-5" />
              <span className="text-sm">Made with love in India</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-monitor-text">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => handleNavigation(link.href)}
                    className="text-monitor-muted hover:text-primary-400 transition-colors duration-200 text-sm text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-monitor-text">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => handleNavigation(link.href)}
                    className="text-monitor-muted hover:text-primary-400 transition-colors duration-200 text-sm text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-monitor-text">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => handleNavigation(link.href)}
                    className="text-monitor-muted hover:text-primary-400 transition-colors duration-200 text-sm text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-monitor-text">Categories</h4>
            <ul className="space-y-3">
              {footerLinks.categories.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => handleNavigation(link.href)}
                    className="text-monitor-muted hover:text-primary-400 transition-colors duration-200 text-sm text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Section */}
        <div className="border-t border-monitor-border mt-12 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center shadow-monitor-glow">
                <EnvelopeIcon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-monitor-muted text-sm">Email us</p>
                <p className="text-monitor-text font-medium">hello@smartbuyai.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-monitor-success rounded-lg flex items-center justify-center shadow-monitor-glow">
                <PhoneIcon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-monitor-muted text-sm">Call us</p>
                <p className="text-monitor-text font-medium">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-monitor-accent rounded-lg flex items-center justify-center shadow-monitor-glow">
                <MapPinIcon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-monitor-muted text-sm">Visit us</p>
                <p className="text-monitor-text font-medium">Bangalore, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-monitor-border mt-12 pt-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-2xl font-bold text-monitor-text mb-4">
              Stay Updated with Smart Shopping Tips
            </h4>
            <p className="text-monitor-muted mb-6">
              Get the latest AI insights, product recommendations, and exclusive deals delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-monitor-card border border-monitor-border rounded-xl text-monitor-text placeholder-monitor-muted focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
              <button className="bg-gradient-to-r from-primary-600 to-monitor-accent text-white font-semibold px-6 py-3 rounded-xl hover:from-primary-700 hover:to-primary-500 transition-all duration-200 shadow-monitor-glow hover:shadow-monitor-glow">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-monitor-border bg-monitor-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-monitor-muted text-sm">
              © 2024 Smart-Buy AI. All rights reserved. Built with ❤️ for Indian consumers.
            </div>
            <div className="flex items-center space-x-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-2xl hover:scale-110 transition-transform duration-200"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}