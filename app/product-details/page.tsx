'use client'

import { useRouter } from 'next/navigation'
import Header from '../components/Header'
import { ArrowLeftIcon, InformationCircleIcon, StarIcon } from '@heroicons/react/24/outline'

export default function ProductDetailsPage() {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      <div className="pt-20 pb-16 bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card text-monitor-text">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => handleNavigation('/')}
            className="flex items-center text-primary-400 hover:text-primary-300 mb-8 px-4 py-2 rounded-lg hover:bg-monitor-card/50 transition-all duration-200 border border-monitor-border bg-monitor-card/30"
          >
            <ArrowLeftIcon className="h-6 w-6 mr-1" />
            Back to Results
          </button>

          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-secondary-600 to-monitor-success rounded-full flex items-center justify-center mx-auto mb-6 shadow-monitor-glow">
              <InformationCircleIcon className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-monitor-text mb-4">
              Product Details
            </h1>
            <p className="text-xl text-monitor-muted max-w-2xl mx-auto">
              Detailed product information and specifications
            </p>
          </div>

          <div className="bg-monitor-card border border-monitor-border rounded-2xl p-8 shadow-monitor-card">
            <div className="text-center">
              <StarIcon className="h-16 w-16 text-monitor-warning mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-monitor-text mb-4">
                Detailed View Coming Soon
              </h2>
              <p className="text-monitor-muted mb-8">
                We're building comprehensive product detail pages with specifications, reviews, and comparisons.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => handleNavigation('/categories')}
                  className="bg-secondary-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-secondary-700 transition-colors shadow-monitor-glow"
                >
                  Browse Products
                </button>
                <button 
                  onClick={() => handleNavigation('/')}
                  className="bg-monitor-surface border border-monitor-border text-monitor-text font-semibold px-8 py-3 rounded-xl hover:bg-monitor-card transition-colors"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}