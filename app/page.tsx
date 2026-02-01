'use client'

import { useState } from 'react'
import { StarIcon } from '@heroicons/react/24/solid'
import Header from './components/Header'
import Hero from './components/Hero'
import CategorySelector from './components/CategorySelector'
import SearchBar from './components/SearchBar'
import PreferenceForm from './components/PreferenceForm'
import RecommendationResults from './components/RecommendationResults'
import ComparisonView from './components/ComparisonView'

export default function Home() {
  const [currentStep, setCurrentStep] = useState('home') // home, preferences, results, comparison
  const [selectedCategory, setSelectedCategory] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [userPreferences, setUserPreferences] = useState(null)
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [selectedProducts, setSelectedProducts] = useState<any[]>([])

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    setCurrentStep('preferences')
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentStep('preferences')
  }

  const handlePreferencesSubmit = async (preferences: any) => {
    setUserPreferences(preferences)
    
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          preferences,
          category: selectedCategory,
          searchQuery
        })
      })
      
      const data = await response.json()
      setRecommendations(data.recommendations || generateMockRecommendations())
      setCurrentStep('results')
    } catch (error) {
      console.error('Error fetching recommendations:', error)
      // Fallback to mock data
      setRecommendations(generateMockRecommendations())
      setCurrentStep('results')
    }
  }

  const handleCompareProducts = (products: any[]) => {
    setSelectedProducts(products)
    setCurrentStep('comparison')
  }

  const generateMockRecommendations = () => {
    // Enhanced mock data with comprehensive product information
    return [
      {
        id: 1,
        name: 'iPhone 15 Pro',
        brand: 'Apple',
        price: 134900,
        originalPrice: 139900,
        discount: 4,
        rating: 4.8,
        reviewCount: 2847,
        score: 92,
        image: 'https://via.placeholder.com/300x200',
        explanation: 'Excellent value within your budget range, matches most of your preferred features, highly rated by users.',
        pros: ['Exceptional camera quality', 'Premium titanium build', 'Lightning-fast performance', 'Excellent display'],
        cons: ['Very expensive', 'Limited storage options', 'No charger in box', 'Battery life could be better'],
        tags: ['Premium', 'Latest', 'Flagship'],
        emi: 'Starting ₹5,621/month',
        deliveryTime: '2-3 days',
        warranty: '1 Year',
        availability: true
      },
      {
        id: 2,
        name: 'Samsung Galaxy S24',
        brand: 'Samsung',
        price: 79999,
        originalPrice: 84999,
        discount: 6,
        rating: 4.6,
        reviewCount: 1923,
        score: 88,
        image: 'https://via.placeholder.com/300x200',
        explanation: 'Great value for money with versatile features and competitive pricing.',
        pros: ['Good value', 'Versatile features', 'Great display', 'AI capabilities'],
        cons: ['Software can be bloated', 'Plastic back feels cheap', 'Slower charging'],
        tags: ['AI Features', 'Value for Money', 'Popular'],
        emi: 'Starting ₹3,333/month',
        deliveryTime: '1-2 days',
        warranty: '1 Year',
        availability: true
      },
      {
        id: 3,
        name: 'OnePlus 12',
        brand: 'OnePlus',
        price: 64999,
        originalPrice: 69999,
        discount: 7,
        rating: 4.5,
        reviewCount: 1456,
        score: 85,
        image: 'https://via.placeholder.com/300x200',
        explanation: 'Excellent performance with super fast charging and clean software experience.',
        pros: ['Excellent performance', 'Super fast charging', 'Clean software', 'Great display'],
        cons: ['Camera could be better', 'No wireless charging', 'Limited availability'],
        tags: ['Gaming', 'Fast Charging', 'Performance'],
        emi: 'Starting ₹2,708/month',
        deliveryTime: '3-4 days',
        warranty: '1 Year',
        availability: true
      }
    ]
  }

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      {currentStep === 'home' && (
        <div className="animate-fade-in">
          <Hero />
          
          {/* Monitor-style Search Section */}
          <div className="bg-monitor-surface border-t border-monitor-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-monitor-text mb-4">
                  Start Your Smart Shopping Journey
                </h2>
                <p className="text-monitor-muted text-lg max-w-2xl mx-auto">
                  Search for products or browse categories to get AI-powered recommendations
                </p>
              </div>
              
              <SearchBar onSearch={handleSearch} />
              
              <div className="mt-16">
                <CategorySelector onCategorySelect={handleCategorySelect} />
              </div>
            </div>
          </div>

          {/* Monitor-style Features Dashboard */}
          <div className="bg-monitor-surface py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-monitor-text mb-4">
                  AI-Powered Product Analysis Dashboard
                </h2>
                <p className="text-monitor-muted text-lg">
                  Real-time insights and intelligent recommendations
                </p>
              </div>

              {/* Dashboard Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Sentiment Analysis Card */}
                <div className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-monitor-text">Sentiment Analysis</h3>
                    <div className="w-3 h-3 bg-monitor-success rounded-full animate-pulse"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-monitor-muted text-sm">Positive Reviews</span>
                      <span className="text-monitor-success font-medium">78%</span>
                    </div>
                    <div className="w-full bg-monitor-border rounded-full h-2">
                      <div className="bg-monitor-success h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-monitor-muted text-sm">Neutral</span>
                      <span className="text-monitor-muted font-medium">15%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-monitor-muted text-sm">Negative</span>
                      <span className="text-monitor-error font-medium">7%</span>
                    </div>
                  </div>
                </div>

                {/* Price Tracking Card */}
                <div className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-monitor-text">Price Trends</h3>
                    <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-monitor-muted text-sm">Current Avg</span>
                      <span className="text-monitor-text font-bold">₹45,999</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-monitor-muted text-sm">30-day Low</span>
                      <span className="text-monitor-success font-medium">₹42,999</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-monitor-muted text-sm">Trend</span>
                      <span className="text-monitor-success font-medium">↓ 5.2%</span>
                    </div>
                  </div>
                </div>

                {/* AI Confidence Card */}
                <div className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-monitor-text">AI Confidence</h3>
                    <div className="w-3 h-3 bg-monitor-warning rounded-full animate-pulse"></div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary-400 mb-2">94%</div>
                    <p className="text-monitor-muted text-sm mb-4">Recommendation Accuracy</p>
                    <div className="w-full bg-monitor-border rounded-full h-2">
                      <div className="bg-primary-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Products Showcase */}
          <div className="bg-monitor-surface border-t border-monitor-border py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-monitor-text mb-4">
                  Featured Products with AI Analysis
                </h2>
                <p className="text-monitor-muted text-lg">
                  See how our AI evaluates and scores real products
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* iPhone 15 Pro */}
                <div className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300 hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold">#1</span>
                    </div>
                    <div className="bg-monitor-success/20 text-monitor-success px-3 py-1 rounded-full text-sm font-semibold border border-monitor-success/30">
                      92/100 AI Score
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-monitor-text mb-2">iPhone 15 Pro</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-sm text-monitor-muted line-through">₹1,39,900</span>
                    <span className="text-2xl font-bold text-primary-400">₹1,34,900</span>
                    <span className="bg-monitor-success/20 text-monitor-success px-2 py-1 rounded text-xs font-semibold border border-monitor-success/30">
                      4% OFF
                    </span>
                  </div>
                  <div className="flex items-center mb-4">
                    <StarIcon className="h-5 w-5 text-monitor-warning" />
                    <span className="ml-1 text-monitor-muted text-sm">4.8 (2,847 reviews)</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">Premium</span>
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">Latest</span>
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">Flagship</span>
                  </div>
                  <p className="text-monitor-muted text-sm mb-4">
                    Excellent value within your budget range, matches most of your preferred features, highly rated by users.
                  </p>
                  <div className="text-sm text-monitor-muted">
                    <div>EMI: Starting ₹5,621/month</div>
                    <div>Delivery: 2-3 days</div>
                  </div>
                </div>

                {/* Samsung Galaxy S24 */}
                <div className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300 hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold">#2</span>
                    </div>
                    <div className="bg-primary-600/20 text-primary-400 px-3 py-1 rounded-full text-sm font-semibold border border-primary-500/30">
                      88/100 AI Score
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-monitor-text mb-2">Samsung Galaxy S24</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-sm text-monitor-muted line-through">₹84,999</span>
                    <span className="text-2xl font-bold text-primary-400">₹79,999</span>
                    <span className="bg-monitor-success/20 text-monitor-success px-2 py-1 rounded text-xs font-semibold border border-monitor-success/30">
                      6% OFF
                    </span>
                  </div>
                  <div className="flex items-center mb-4">
                    <StarIcon className="h-5 w-5 text-monitor-warning" />
                    <span className="ml-1 text-monitor-muted text-sm">4.6 (1,923 reviews)</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">AI Features</span>
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">Value</span>
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">Popular</span>
                  </div>
                  <p className="text-monitor-muted text-sm mb-4">
                    Great value for money, versatile camera system, beautiful display, good battery life.
                  </p>
                  <div className="text-sm text-monitor-muted">
                    <div>EMI: Starting ₹3,333/month</div>
                    <div>Delivery: 1-2 days</div>
                  </div>
                </div>

                {/* MacBook Air M3 */}
                <div className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300 hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold">#3</span>
                    </div>
                    <div className="bg-monitor-success/20 text-monitor-success px-3 py-1 rounded-full text-sm font-semibold border border-monitor-success/30">
                      95/100 AI Score
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-monitor-text mb-2">MacBook Air M3</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-2xl font-bold text-primary-400">₹1,14,900</span>
                  </div>
                  <div className="flex items-center mb-4">
                    <StarIcon className="h-5 w-5 text-monitor-warning" />
                    <span className="ml-1 text-monitor-muted text-sm">4.9 (892 reviews)</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">Premium</span>
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">Performance</span>
                    <span className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">Battery Life</span>
                  </div>
                  <p className="text-monitor-muted text-sm mb-4">
                    Incredible performance, amazing battery life, silent operation, beautiful display.
                  </p>
                  <div className="text-sm text-monitor-muted">
                    <div>EMI: Starting ₹4,788/month</div>
                    <div>Delivery: 3-5 days</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentStep === 'preferences' && (
        <div className="animate-slide-up pt-20 bg-monitor-bg min-h-screen">
          <PreferenceForm 
            category={selectedCategory}
            searchQuery={searchQuery}
            onSubmit={handlePreferencesSubmit}
            onBack={() => setCurrentStep('home')}
          />
        </div>
      )}

      {currentStep === 'results' && (
        <div className="animate-slide-up pt-20 bg-monitor-bg min-h-screen">
          <RecommendationResults 
            recommendations={recommendations}
            onCompare={handleCompareProducts}
            onBack={() => setCurrentStep('preferences')}
          />
        </div>
      )}

      {currentStep === 'comparison' && (
        <div className="animate-slide-up pt-20 bg-monitor-bg min-h-screen">
          <ComparisonView 
            products={selectedProducts}
            onBack={() => setCurrentStep('results')}
          />
        </div>
      )}
    </div>
  )
}