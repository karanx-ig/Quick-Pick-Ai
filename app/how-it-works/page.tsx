'use client'

import Header from '../components/Header'
import { useRouter } from 'next/navigation'
import { 
  MagnifyingGlassIcon,
  CogIcon,
  SparklesIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

export default function HowItWorksPage() {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }
  const steps = [
    {
      id: 1,
      title: 'Tell Us What You Need',
      description: 'Describe your requirements in natural language or browse by category',
      icon: MagnifyingGlassIcon,
      details: [
        'Natural language search understanding',
        'Category-based browsing',
        'Voice search capability',
        'Image-based search (coming soon)'
      ],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'Share Your Preferences',
      description: 'Set your budget, preferred brands, key features, and usage requirements',
      icon: CogIcon,
      details: [
        'Budget range selection',
        'Brand preferences',
        'Feature requirements',
        'Usage patterns',
        'Priority settings'
      ],
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      id: 3,
      title: 'AI Analyzes & Scores',
      description: 'Our AI processes thousands of products and reviews to find the best matches',
      icon: SparklesIcon,
      details: [
        'Advanced machine learning algorithms',
        'Real-time price comparison',
        'Review sentiment analysis',
        'Feature matching',
        'Quality assessment'
      ],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 4,
      title: 'Get Smart Recommendations',
      description: 'Receive ranked product suggestions with clear explanations',
      icon: ChartBarIcon,
      details: [
        'Transparent AI scoring',
        'Detailed explanations',
        'Pros and cons analysis',
        'Price-performance ratio',
        'User review summaries'
      ],
      gradient: 'from-orange-500 to-red-500'
    },
    {
      id: 5,
      title: 'Compare & Decide',
      description: 'Use our comparison tools to make the final decision with confidence',
      icon: CheckCircleIcon,
      details: [
        'Side-by-side comparisons',
        'Feature highlighting',
        'Price tracking',
        'Purchase links',
        'Decision support'
      ],
      gradient: 'from-indigo-500 to-purple-500'
    }
  ]

  const features = [
    {
      title: 'AI-Powered Analysis',
      description: 'Advanced algorithms analyze product specifications, reviews, and market data',
      icon: '🤖',
      stats: '10K+ products analyzed daily'
    },
    {
      title: 'Indian Market Focus',
      description: 'Pricing in ₹ with local brands, preferences, and market conditions',
      icon: '🇮🇳',
      stats: '500+ Indian brands covered'
    },
    {
      title: 'Real-time Updates',
      description: 'Live price tracking and inventory updates from multiple retailers',
      icon: '⚡',
      stats: '24/7 price monitoring'
    },
    {
      title: 'Transparent Scoring',
      description: 'Clear explanations for every recommendation with detailed reasoning',
      icon: '📊',
      stats: '95% user satisfaction'
    }
  ]

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      {/* Hero Section */}
      <div className="pt-20 pb-16 bg-gradient-to-br from-monitor-bg via-monitor-surface to-dark-900 text-monitor-text relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-pulse-soft"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-monitor-accent/10 rounded-full blur-3xl animate-pulse-soft"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 bg-monitor-card/50 backdrop-blur-sm rounded-full text-primary-400 text-sm font-medium mb-8 border border-monitor-border">
              <SparklesIcon className="h-6 w-6 mr-2" />
              AI-Powered Shopping Made Simple
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-monitor-text via-primary-400 to-monitor-accent bg-clip-text text-transparent">
              How Smart-Buy AI Works
            </h1>
            <p className="text-xl text-monitor-muted max-w-3xl mx-auto leading-relaxed">
              Discover how our advanced AI technology helps you make smarter purchasing decisions in just 5 simple steps
            </p>
          </div>
        </div>
      </div>

      {/* Steps Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
            Your Journey to Smart Shopping
          </h2>
          <p className="text-lg text-monitor-muted max-w-2xl mx-auto">
            Follow these simple steps to get personalized product recommendations powered by artificial intelligence
          </p>
        </div>

        <div className="space-y-16">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`flex flex-col lg:flex-row items-center gap-12 animate-slide-up ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${step.gradient} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-monitor-glow`}>
                    {step.id}
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-monitor-text">
                      {step.title}
                    </h3>
                    <p className="text-lg text-monitor-muted mt-2">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {step.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircleIcon className="w-6 h-6 text-monitor-success flex-shrink-0" />
                      <span className="text-monitor-muted">{detail}</span>
                    </div>
                  ))}
                </div>

                {index < steps.length - 1 && (
                  <div className="flex items-center space-x-2 text-primary-400">
                    <span className="font-medium">Next Step</span>
                    <ArrowRightIcon className="w-5 h-5" />
                  </div>
                )}
              </div>

              {/* Visual */}
              <div className="flex-1 flex justify-center">
                <div className={`w-64 h-64 bg-gradient-to-br ${step.gradient} rounded-3xl flex items-center justify-center shadow-monitor-card hover:scale-105 transition-transform duration-300 border border-monitor-border`}>
                  <step.icon className="w-28 h-28 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-monitor-surface border-t border-monitor-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
              Why Choose Smart-Buy AI?
            </h2>
            <p className="text-lg text-monitor-muted max-w-2xl mx-auto">
              Our advanced features make product discovery and comparison effortless and accurate
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-monitor-card border border-monitor-border rounded-2xl p-8 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300 hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-monitor-text mb-3">
                  {feature.title}
                </h3>
                <p className="text-monitor-muted mb-4 leading-relaxed">
                  {feature.description}
                </p>
                <div className="text-sm font-semibold text-primary-400 bg-primary-600/20 px-3 py-1 rounded-full inline-block border border-primary-500/30">
                  {feature.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Algorithm Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
            Our AI Scoring Algorithm
          </h2>
          <p className="text-lg text-monitor-muted max-w-2xl mx-auto">
            Transparent and explainable AI that you can trust
          </p>
        </div>

        <div className="bg-monitor-card border border-monitor-border rounded-3xl shadow-monitor-card p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-monitor-text mb-6">
                How We Calculate Product Scores
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-primary-600/10 border border-primary-500/30 rounded-xl">
                  <span className="font-medium text-monitor-text">Price Match</span>
                  <span className="font-bold text-primary-400">30%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-monitor-success/10 border border-monitor-success/30 rounded-xl">
                  <span className="font-medium text-monitor-text">Feature Match</span>
                  <span className="font-bold text-monitor-success">30%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-monitor-accent/10 border border-monitor-accent/30 rounded-xl">
                  <span className="font-medium text-monitor-text">User Ratings</span>
                  <span className="font-bold text-monitor-accent">25%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-monitor-warning/10 border border-monitor-warning/30 rounded-xl">
                  <span className="font-medium text-monitor-text">Review Sentiment</span>
                  <span className="font-bold text-monitor-warning">15%</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-600 to-monitor-accent rounded-2xl p-8 text-white border border-primary-500/30">
              <h4 className="text-xl font-bold mb-4">Final Score Formula</h4>
              <div className="bg-monitor-card/20 backdrop-blur-sm rounded-xl p-4 font-mono text-sm border border-monitor-border">
                Score = (Price × 0.30) + (Features × 0.30) + (Ratings × 0.25) + (Sentiment × 0.15)
              </div>
              <p className="mt-4 text-primary-100">
                Every recommendation comes with a detailed explanation of how the score was calculated.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-600 to-monitor-accent text-white py-16 border-t border-monitor-border">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Smart Shopping?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of users who make better purchasing decisions with AI
          </p>
          <button 
            onClick={() => handleNavigation('/categories')}
            className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-2xl hover:bg-primary-50 transition-all duration-200 shadow-monitor-glow hover:scale-105"
          >
            Start Your Smart Shopping Journey
          </button>
        </div>
      </div>
    </div>
  )
}