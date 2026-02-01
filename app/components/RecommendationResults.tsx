'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeftIcon, StarIcon, CheckIcon } from '@heroicons/react/24/solid'
import { HeartIcon, ShareIcon } from '@heroicons/react/24/outline'

interface Product {
  id: number
  name: string
  brand: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  score: number
  image: string
  explanation: string
  pros: string[]
  cons: string[]
  specifications?: any
  emi?: string
  deliveryTime?: string
  warranty?: string
  tags?: string[]
  availability: boolean
}

interface RecommendationResultsProps {
  recommendations: Product[]
  onCompare: (products: Product[]) => void
  onBack: () => void
}

export default function RecommendationResults({ recommendations, onCompare, onBack }: RecommendationResultsProps) {
  const router = useRouter()
  const [selectedForComparison, setSelectedForComparison] = useState<number[]>([])

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }

  const toggleComparison = (productId: number) => {
    setSelectedForComparison(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const handleCompare = () => {
    const productsToCompare = recommendations.filter(p => selectedForComparison.includes(p.id))
    onCompare(productsToCompare)
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-blue-600 bg-blue-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  return (
    <div className="min-h-screen bg-monitor-bg py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-primary-400 hover:text-primary-300 px-4 py-2 rounded-lg hover:bg-monitor-card/50 transition-all duration-200 border border-monitor-border bg-monitor-card/30"
          >
            <ChevronLeftIcon className="h-6 w-6 mr-1" />
            Back to preferences
          </button>
          
          {selectedForComparison.length > 1 && (
            <button
              onClick={handleCompare}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-monitor-glow"
            >
              Compare Selected ({selectedForComparison.length})
            </button>
          )}
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-monitor-text mb-2">
            AI Recommendations
          </h1>
          <p className="text-monitor-muted">
            Based on your preferences, here are the best products we found
          </p>
        </div>

        <div className="space-y-6">
          {recommendations.map((product, index) => (
            <div key={product.id} className="bg-monitor-card border border-monitor-border rounded-xl shadow-monitor-card overflow-hidden hover:shadow-monitor-glow transition-all duration-300">
              <div className="p-6">
                <div className="flex items-start space-x-6">
                  {/* Rank Badge */}
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                      index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-400'
                    }`}>
                      #{index + 1}
                    </div>
                  </div>

                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-monitor-text mb-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center space-x-4 mb-2">
                          <div className="flex items-center space-x-2">
                            {product.originalPrice && product.discount && (
                              <span className="text-sm text-monitor-muted line-through">
                                ₹{product.originalPrice.toLocaleString('en-IN')}
                              </span>
                            )}
                            <span className="text-2xl font-bold text-primary-400">
                              ₹{product.price.toLocaleString('en-IN')}
                            </span>
                            {product.discount && (
                              <span className="bg-monitor-success/20 text-monitor-success px-2 py-1 rounded text-xs font-semibold border border-monitor-success/30">
                                {product.discount}% OFF
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="flex items-center">
                            <StarIcon className="h-6 w-6 text-monitor-warning" />
                            <span className="ml-1 text-monitor-muted">{product.rating}</span>
                            <span className="ml-1 text-monitor-muted text-sm">({product.reviewCount || 0} reviews)</span>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-sm font-semibold border ${getScoreColor(product.score)}`}>
                            {product.score}/100 AI Score
                          </div>
                        </div>
                        
                        {/* Tags */}
                        {product.tags && product.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {product.tags.map((tag, idx) => (
                              <span key={idx} className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        
                        {/* Additional Info */}
                        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                          {product.emi && (
                            <div>
                              <span className="text-monitor-muted">EMI: </span>
                              <span className="text-monitor-text font-medium">{product.emi}</span>
                            </div>
                          )}
                          {product.deliveryTime && (
                            <div>
                              <span className="text-monitor-muted">Delivery: </span>
                              <span className="text-monitor-text font-medium">{product.deliveryTime}</span>
                            </div>
                          )}
                          {product.warranty && (
                            <div>
                              <span className="text-monitor-muted">Warranty: </span>
                              <span className="text-monitor-text font-medium">{product.warranty}</span>
                            </div>
                          )}
                          {product.brand && (
                            <div>
                              <span className="text-monitor-muted">Brand: </span>
                              <span className="text-monitor-text font-medium">{product.brand}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-monitor-muted hover:text-monitor-error transition-colors">
                          <HeartIcon className="h-7 w-7" />
                        </button>
                        <button className="p-2 text-monitor-muted hover:text-primary-400 transition-colors">
                          <ShareIcon className="h-7 w-7" />
                        </button>
                      </div>
                    </div>

                    {/* AI Explanation */}
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">AI</span>
                          </div>
                        </div>
                        <div className="ml-3">
                          <p className="text-blue-800">{product.explanation}</p>
                        </div>
                      </div>
                    </div>

                    {/* Pros and Cons */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-semibold text-green-700 mb-2">Pros</h4>
                        <ul className="space-y-1">
                          {product.pros.map((pro, idx) => (
                            <li key={idx} className="flex items-center text-sm text-green-600">
                              <CheckIcon className="h-5 w-5 mr-2" />
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-700 mb-2">Cons</h4>
                        <ul className="space-y-1">
                          {product.cons.map((con, idx) => (
                            <li key={idx} className="flex items-center text-sm text-red-600">
                              <span className="w-4 h-4 mr-2 text-center">−</span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => toggleComparison(product.id)}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-colors ${
                          selectedForComparison.includes(product.id)
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {selectedForComparison.includes(product.id) ? 'Remove from Compare' : 'Add to Compare'}
                      </button>
                      <button 
                        onClick={() => handleNavigation('/product-details')}
                        className="bg-secondary-600 text-white px-6 py-2 rounded-lg hover:bg-secondary-700 transition-colors"
                      >
                        View Details
                      </button>
                      <button 
                        onClick={() => handleNavigation('/checkout')}
                        className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Sticky Bar */}
        {selectedForComparison.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="font-medium text-gray-900">
                  {selectedForComparison.length} products selected for comparison
                </span>
                <button
                  onClick={() => setSelectedForComparison([])}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Clear all
                </button>
              </div>
              <button
                onClick={handleCompare}
                disabled={selectedForComparison.length < 2}
                className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Compare Products
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}