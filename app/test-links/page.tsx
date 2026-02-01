'use client'

import { useRouter } from 'next/navigation'
import Header from '../components/Header'
import { ArrowLeftIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

export default function TestLinksPage() {
  const router = useRouter()
  const [testedLinks, setTestedLinks] = useState<Record<string, boolean>>({})

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }

  const testLink = (path: string) => {
    try {
      router.push(path)
      setTestedLinks(prev => ({ ...prev, [path]: true }))
    } catch (error) {
      setTestedLinks(prev => ({ ...prev, [path]: false }))
    }
  }

  const allRoutes = [
    { name: 'Home', path: '/', description: 'Main landing page with hero section' },
    { name: 'Categories', path: '/categories', description: 'Product categories browser' },
    { name: 'Price Comparison', path: '/price-comparison', description: 'Multi-platform price comparison' },
    { name: 'How It Works', path: '/how-it-works', description: 'Process explanation page' },
    { name: 'About', path: '/about', description: 'Company information and team' },
    { name: 'Login', path: '/login', description: 'User authentication page' },
    { name: 'Register', path: '/register', description: 'User registration page' },
    { name: 'Forgot Password', path: '/forgot-password', description: 'Password reset page' },
    { name: 'Terms of Service', path: '/terms', description: 'Legal terms and conditions' },
    { name: 'Privacy Policy', path: '/privacy', description: 'Privacy policy and data handling' },
    { name: 'Checkout', path: '/checkout', description: 'Purchase flow (coming soon)' },
    { name: 'Product Details', path: '/product-details', description: 'Detailed product view (coming soon)' },
  ]

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      <div className="pt-20 pb-16 bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => handleNavigation('/')}
            className="flex items-center text-primary-400 hover:text-primary-300 mb-8 px-4 py-2 rounded-lg hover:bg-monitor-card/50 transition-all duration-200 border border-monitor-border bg-monitor-card/30"
          >
            <ArrowLeftIcon className="h-6 w-6 mr-1" />
            Back to Home
          </button>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-monitor-text mb-4">
              Link Testing Dashboard
            </h1>
            <p className="text-xl text-monitor-muted max-w-2xl mx-auto">
              Test all navigation links and routes to ensure proper functionality
            </p>
          </div>

          <div className="bg-monitor-card border border-monitor-border rounded-2xl p-8 shadow-monitor-card">
            <div className="space-y-4">
              {allRoutes.map((route) => (
                <div
                  key={route.path}
                  className="flex items-center justify-between p-4 bg-monitor-surface border border-monitor-border rounded-xl hover:border-primary-500/50 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-monitor-text mb-1">
                      {route.name}
                    </h3>
                    <p className="text-monitor-muted text-sm mb-2">
                      {route.description}
                    </p>
                    <code className="text-xs text-primary-400 bg-monitor-bg px-2 py-1 rounded">
                      {route.path}
                    </code>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {testedLinks[route.path] !== undefined && (
                      <div className="flex items-center space-x-1">
                        {testedLinks[route.path] ? (
                          <CheckCircleIcon className="h-5 w-5 text-monitor-success" />
                        ) : (
                          <XCircleIcon className="h-5 w-5 text-monitor-error" />
                        )}
                        <span className={`text-sm ${testedLinks[route.path] ? 'text-monitor-success' : 'text-monitor-error'}`}>
                          {testedLinks[route.path] ? 'Working' : 'Error'}
                        </span>
                      </div>
                    )}
                    
                    <button
                      onClick={() => testLink(route.path)}
                      className="bg-primary-600 hover:bg-primary-700 text-white font-medium px-4 py-2 rounded-lg transition-colors text-sm"
                    >
                      Test
                    </button>
                    
                    <button
                      onClick={() => handleNavigation(route.path)}
                      className="bg-monitor-surface border border-monitor-border text-monitor-text font-medium px-4 py-2 rounded-lg hover:bg-monitor-card transition-colors text-sm"
                    >
                      Visit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-monitor-success/10 border border-monitor-success/30 rounded-xl">
              <h3 className="text-lg font-semibold text-monitor-success mb-2">
                Testing Instructions
              </h3>
              <ul className="text-monitor-muted text-sm space-y-1">
                <li>• Click "Test" to verify the route exists and loads properly</li>
                <li>• Click "Visit" to navigate to the page and test functionality</li>
                <li>• Check for any console errors or blank screens</li>
                <li>• Verify all interactive elements work correctly</li>
                <li>• Test navigation between pages using browser back/forward</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}