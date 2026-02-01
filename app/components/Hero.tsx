'use client'

import { SparklesIcon, ChartBarIcon, ShieldCheckIcon, LightBulbIcon, PlayIcon, ArrowsUpDownIcon } from '@heroicons/react/24/outline'
import { useRouter } from 'next/navigation'

export default function Hero() {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }
  return (
    <div className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card"></div>
      
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500 bg-opacity-10 rounded-full blur-3xl animate-pulse-soft"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-monitor-accent bg-opacity-10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-secondary-400 bg-opacity-5 rounded-full blur-2xl animate-bounce-gentle"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="text-center">
          {/* Main Heading */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 bg-monitor-card/50 backdrop-blur-sm rounded-full text-monitor-text text-sm font-medium mb-8 border border-monitor-border hover:bg-monitor-card/70 transition-all duration-300">
              <SparklesIcon className="h-5 w-5 mr-2 text-primary-400" />
              AI-Powered Shopping Assistant for India
              <div className="ml-2 w-2 h-2 bg-monitor-success rounded-full animate-pulse"></div>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-monitor-text mb-8 leading-tight">
              Smart Product Decisions
              <span className="block bg-gradient-to-r from-primary-400 via-monitor-accent to-primary-300 bg-clip-text text-transparent animate-pulse-soft">
                Made Simple
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-monitor-muted mb-12 max-w-4xl mx-auto leading-relaxed">
              Let our advanced AI analyze thousands of products, reviews, and specifications 
              to find the perfect match for your needs and budget in the Indian market.
            </p>
          </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20 animate-slide-up">
                <button 
                  onClick={() => handleNavigation('/categories')}
                  className="group bg-primary-600 hover:bg-primary-700 text-white font-semibold px-10 py-5 rounded-2xl transition-all duration-300 shadow-monitor-glow hover:shadow-monitor-glow hover:scale-110 active:scale-95 flex items-center space-x-3"
                >
                  <span>Start Shopping Smart</span>
                  <SparklesIcon className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
                </button>
                <button 
                  onClick={() => handleNavigation('/price-comparison')}
                  className="group bg-monitor-card/50 backdrop-blur-sm text-monitor-text font-semibold px-10 py-5 rounded-2xl border border-monitor-border hover:bg-monitor-card/70 transition-all duration-300 flex items-center space-x-3"
                >
                  <ArrowsUpDownIcon className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                  <span>Compare Prices</span>
                </button>
              </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20 animate-slide-up">
            <div className="group bg-monitor-card/50 backdrop-blur-lg border border-monitor-border rounded-3xl p-8 text-left hover:bg-monitor-card/70 transition-all duration-500 hover:scale-105 hover:rotate-1 shadow-monitor-card">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-monitor-success rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-monitor-glow">
                  <LightBulbIcon className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-monitor-text text-xl mb-2">AI-Powered Analysis</h3>
                  <p className="text-monitor-muted text-sm">Smart recommendations based on your unique preferences</p>
                </div>
              </div>
              <div className="text-monitor-muted text-sm">
                Our AI processes over 10,000 products daily to bring you the most accurate recommendations.
              </div>
            </div>
            
            <div className="group bg-monitor-card/50 backdrop-blur-lg border border-monitor-border rounded-3xl p-8 text-left hover:bg-monitor-card/70 transition-all duration-500 hover:scale-105 hover:-rotate-1 shadow-monitor-card">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-monitor-accent rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-monitor-glow">
                  <ChartBarIcon className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-monitor-text text-xl mb-2">Transparent Comparisons</h3>
                  <p className="text-monitor-muted text-sm">Clear explanations for every recommendation we make</p>
                </div>
              </div>
              <div className="text-monitor-muted text-sm">
                No black box algorithms - understand exactly why we recommend each product.
              </div>
            </div>
            
            <div className="group bg-monitor-card/50 backdrop-blur-lg border border-monitor-border rounded-3xl p-8 text-left hover:bg-monitor-card/70 transition-all duration-500 hover:scale-105 hover:rotate-1 shadow-monitor-card">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-monitor-warning to-primary-600 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-monitor-glow">
                  <ShieldCheckIcon className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-monitor-text text-xl mb-2">Indian Market Focus</h3>
                  <p className="text-monitor-muted text-sm">Pricing in ₹ with local brands and market insights</p>
                </div>
              </div>
              <div className="text-monitor-muted text-sm">
                Built specifically for Indian consumers with local pricing and brand preferences.
              </div>
            </div>
          </div>

          {/* Enhanced Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto animate-fade-in">
            {[
              { number: '50K+', label: 'Happy Users', sublabel: 'and growing daily' },
              { number: '95%', label: 'Accuracy Rate', sublabel: 'in recommendations' },
              { number: '2M+', label: 'Reviews Analyzed', sublabel: 'for better insights' },
              { number: '24/7', label: 'AI Availability', sublabel: 'always here to help' }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl md:text-5xl font-bold text-monitor-text mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-primary-400 font-medium mb-1">{stat.label}</div>
                <div className="text-monitor-muted text-sm">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Enhanced Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#111827"/>
        </svg>
      </div>
    </div>
  )
}