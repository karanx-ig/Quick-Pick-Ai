'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '../components/Header'
import { searchProductPrices, getPopularSearches, getPlatformSearchUrl, type ProductComparison } from '../../lib/priceComparison'
import { 
  ArrowLeftIcon, 
  MagnifyingGlassIcon,
  ArrowsUpDownIcon,
  ShoppingCartIcon,
  StarIcon,
  TruckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'

export default function PriceComparisonPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [comparisonData, setComparisonData] = useState<ProductComparison | null>(null)
  const [sortBy, setSortBy] = useState<'price' | 'rating' | 'delivery'>('price')
  const [error, setError] = useState<string | null>(null)
  const [popularSearches] = useState(getPopularSearches())

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    
    setIsLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/price-comparison?q=${encodeURIComponent(searchQuery)}`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      
      if (response.ok && result.success) {
        setComparisonData(result.data)
      } else {
        setError(result.error || 'Product not found. Try searching for popular products like iPhone, Samsung Galaxy, or MacBook.')
      }
    } catch (err) {
      console.error('Search error:', err)
      setError('Failed to fetch price comparison data. Please check your internet connection and try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const getSortedPlatforms = () => {
    if (!comparisonData) return []
    
    let platforms = [...comparisonData.platforms]
    
    switch (sortBy) {
      case 'price':
        return platforms.sort((a, b) => a.price - b.price)
      case 'rating':
        return platforms.sort((a, b) => b.rating - a.rating)
      case 'delivery':
        return platforms.sort((a, b) => {
          const deliveryOrder: Record<string, number> = { 
            'Today': 1, 
            'Tomorrow': 2, 
            '2-3 days': 3, 
            '3-4 days': 4,
            '1-2 days': 2.5,
            '5-7 days': 5
          }
          const aOrder = deliveryOrder[a.deliveryTime] || 10
          const bOrder = deliveryOrder[b.deliveryTime] || 10
          return aOrder - bOrder
        })
      default:
        return platforms
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price)
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'In Stock': return 'text-monitor-success'
      case 'Limited Stock': return 'text-monitor-warning'
      case 'Out of Stock': return 'text-monitor-error'
      default: return 'text-monitor-muted'
    }
  }

  const getDeliveryIcon = (deliveryTime: string) => {
    if (deliveryTime.includes('Today') || deliveryTime.includes('Tomorrow')) {
      return <TruckIcon className="h-4 w-4 text-monitor-success" />
    }
    return <TruckIcon className="h-4 w-4 text-monitor-muted" />
  }

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      <div className="pt-20 pb-8 bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card text-monitor-text">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => handleNavigation('/')}
            className="flex items-center text-primary-400 hover:text-primary-300 mb-8 px-4 py-2 rounded-lg hover:bg-monitor-card/50 transition-all duration-200 border border-monitor-border bg-monitor-card/30"
          >
            <ArrowLeftIcon className="h-6 w-6 mr-1" />
            Back to Home
          </button>

          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-monitor-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-monitor-glow">
              <ArrowsUpDownIcon className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-monitor-text mb-4">
              Price Comparison
            </h1>
            <p className="text-xl text-monitor-muted max-w-3xl mx-auto">
              Compare prices across multiple platforms and find the best deals on your favorite products
            </p>
          </div>

          {/* Search Section */}
          <div className="bg-monitor-card border border-monitor-border rounded-2xl p-8 shadow-monitor-card mb-8">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-monitor-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products (e.g., iPhone 15 Pro, Samsung Galaxy S24, MacBook Air)"
                  className="w-full pl-12 pr-4 py-4 bg-monitor-surface border border-monitor-border rounded-xl text-monitor-text placeholder-monitor-muted focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={isLoading || !searchQuery.trim()}
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-4 rounded-xl transition-colors shadow-monitor-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <MagnifyingGlassIcon className="h-5 w-5" />
                    <span>Compare Prices</span>
                  </>
                )}
              </button>
            </div>
            
            {/* Popular Searches - Streamlined */}
            <div>
              <h4 className="text-sm font-medium text-monitor-muted mb-3">Quick Search:</h4>
              <div className="flex flex-wrap gap-2">
                {popularSearches.slice(0, 6).map((search) => (
                  <button
                    key={search}
                    onClick={() => {
                      setSearchQuery(search)
                      setTimeout(() => handleSearch(), 100)
                    }}
                    className="px-3 py-1 bg-monitor-surface border border-monitor-border rounded-full text-sm text-monitor-text hover:bg-primary-600/10 hover:border-primary-500/30 hover:text-primary-400 transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Error State */}
          {error && (
            <div className="bg-monitor-error/10 border border-monitor-error/30 rounded-2xl p-6 mb-8">
              <div className="flex items-center space-x-3">
                <ExclamationTriangleIcon className="h-6 w-6 text-monitor-error" />
                <div>
                  <h4 className="text-lg font-semibold text-monitor-error mb-1">Search Error</h4>
                  <p className="text-monitor-muted">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Results Section */}
          {comparisonData && (
            <div className="space-y-8">
              {/* Product Summary */}
              <div className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card">
                <div className="flex flex-col lg:flex-row gap-6 items-center">
                  <div className="lg:w-1/4">
                    <img
                      src={comparisonData.image}
                      alt={comparisonData.name}
                      className="w-32 h-32 object-cover rounded-xl border border-monitor-border mx-auto"
                    />
                  </div>
                  <div className="lg:w-1/2 text-center lg:text-left">
                    <h2 className="text-2xl font-bold text-monitor-text mb-2">
                      {comparisonData.brand} {comparisonData.name}
                    </h2>
                    <p className="text-monitor-muted mb-4">{comparisonData.model}</p>
                  </div>
                  <div className="lg:w-1/4">
                    <div className="bg-monitor-success/10 border border-monitor-success/30 rounded-xl p-4 text-center">
                      <div className="text-monitor-success text-sm font-medium mb-1">Best Price</div>
                      <div className="text-2xl font-bold text-monitor-success">
                        {formatPrice(comparisonData.lowestPrice)}
                      </div>
                      <div className="text-xs text-monitor-muted mt-1">
                        Save up to {formatPrice(comparisonData.highestPrice - comparisonData.lowestPrice)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sorting */}
              <div className="bg-monitor-card border border-monitor-border rounded-2xl p-4 shadow-monitor-card">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center space-x-6">
                    <h3 className="text-lg font-semibold text-monitor-text">
                      Compare Prices ({comparisonData.platforms.length} platforms)
                    </h3>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-monitor-success rounded-full"></div>
                        <span className="text-monitor-muted">
                          Avg: {formatPrice(comparisonData.averagePrice)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-monitor-warning rounded-full"></div>
                        <span className="text-monitor-muted">
                          Range: {comparisonData.priceRange}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-monitor-text font-medium">Sort by:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as 'price' | 'rating' | 'delivery')}
                      className="bg-monitor-surface border border-monitor-border rounded-lg px-4 py-2 text-monitor-text focus:ring-2 focus:ring-primary-500 outline-none"
                    >
                      <option value="price">Price (Low to High)</option>
                      <option value="rating">Rating (High to Low)</option>
                      <option value="delivery">Fastest Delivery</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Platform Comparison */}
              <div className="space-y-4">
                {getSortedPlatforms().map((platform, index) => (
                  <div
                    key={platform.platform}
                    className={`bg-monitor-card border rounded-2xl p-6 shadow-monitor-card transition-all duration-300 hover:shadow-monitor-glow ${
                      comparisonData && platform.price === comparisonData.lowestPrice 
                        ? 'border-monitor-success bg-monitor-success/5' 
                        : 'border-monitor-border hover:border-primary-500/50'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row gap-6 items-center">
                      {/* Platform Info */}
                      <div className="flex items-center space-x-4 lg:w-1/4">
                        <div className="text-3xl">{platform.logo}</div>
                        <div>
                          <h4 className="text-xl font-bold text-monitor-text">{platform.platform}</h4>
                          <p className="text-monitor-muted text-sm">{platform.seller}</p>
                        </div>
                        {comparisonData && platform.price === comparisonData.lowestPrice && (
                          <div className="bg-monitor-success text-white text-xs font-bold px-2 py-1 rounded-full">
                            BEST
                          </div>
                        )}
                      </div>

                      {/* Price Info */}
                      <div className="lg:w-1/4 text-center lg:text-left">
                        <div className="text-3xl font-bold text-monitor-text mb-1">
                          {formatPrice(platform.price)}
                        </div>
                        {platform.originalPrice && platform.originalPrice > platform.price && (
                          <div className="flex items-center justify-center lg:justify-start space-x-2">
                            <span className="text-monitor-muted line-through text-sm">
                              {formatPrice(platform.originalPrice)}
                            </span>
                            <span className="bg-monitor-success/20 text-monitor-success px-2 py-1 rounded text-xs font-semibold">
                              {platform.discount}% OFF
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Quick Info */}
                      <div className="lg:w-1/3 space-y-2 text-center lg:text-left">
                        <div className="flex items-center justify-center lg:justify-start space-x-2">
                          <StarIcon className="h-4 w-4 text-monitor-warning" />
                          <span className="text-monitor-text text-sm">
                            {platform.rating} ({platform.reviewCount.toLocaleString()})
                          </span>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start space-x-2">
                          {getDeliveryIcon(platform.deliveryTime)}
                          <span className="text-monitor-text text-sm">{platform.deliveryTime}</span>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start space-x-2">
                          <div className={`w-2 h-2 rounded-full ${
                            platform.availability === 'In Stock' ? 'bg-monitor-success' :
                            platform.availability === 'Limited Stock' ? 'bg-monitor-warning' : 'bg-monitor-error'
                          }`}></div>
                          <span className={`text-sm ${getAvailabilityColor(platform.availability)}`}>
                            {platform.availability}
                          </span>
                        </div>
                      </div>

                      {/* Buy Button */}
                      <div className="lg:w-1/6">
                        <button
                          onClick={() => comparisonData && window.open(getPlatformSearchUrl(platform.platform, comparisonData.name), '_blank')}
                          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-monitor-glow flex items-center justify-center space-x-2"
                        >
                          <ShoppingCartIcon className="h-4 w-4" />
                          <span>Buy Now</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Results State */}
          {!comparisonData && !isLoading && (
            <div className="text-center py-16">
              <ArrowsUpDownIcon className="h-24 w-24 text-monitor-muted mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-monitor-text mb-4">
                Start Comparing Prices
              </h3>
              <p className="text-monitor-muted max-w-2xl mx-auto">
                Search for any product to compare prices across multiple platforms and find the best deals available in India.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}