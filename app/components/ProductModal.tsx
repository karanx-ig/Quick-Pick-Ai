'use client'

import { useState } from 'react'
import { XMarkIcon, StarIcon, HeartIcon, ShareIcon, ShoppingCartIcon } from '@heroicons/react/24/solid'
import { CheckIcon, TruckIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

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

interface ProductModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedImage, setSelectedImage] = useState(0)

  if (!isOpen || !product) return null

  const images = [
    product.image,
    'https://via.placeholder.com/400x300',
    'https://via.placeholder.com/400x300',
    'https://via.placeholder.com/400x300'
  ]

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'comparison', label: 'Compare' }
  ]

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-monitor-success bg-monitor-success/20 border border-monitor-success/30'
    if (score >= 80) return 'text-primary-400 bg-primary-600/20 border border-primary-500/30'
    if (score >= 70) return 'text-monitor-warning bg-monitor-warning/20 border border-monitor-warning/30'
    return 'text-monitor-error bg-monitor-error/20 border border-monitor-error/30'
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-monitor-bg/80 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-monitor-card rounded-2xl text-left overflow-hidden shadow-monitor-glow transform transition-all sm:my-8 sm:align-middle sm:max-w-6xl sm:w-full border border-monitor-border">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-monitor-border">
            <h2 className="text-2xl font-bold text-monitor-text">Product Details</h2>
            <button
              onClick={onClose}
              className="p-2 text-monitor-muted hover:text-monitor-text hover:bg-monitor-surface rounded-lg transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Left side - Images */}
            <div className="lg:w-1/2 p-6">
              <div className="space-y-4">
                {/* Main image */}
                <div className="aspect-square bg-monitor-surface rounded-xl overflow-hidden border border-monitor-border">
                  <img
                    src={images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Thumbnail images */}
                <div className="flex space-x-2">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index 
                          ? 'border-primary-500' 
                          : 'border-monitor-border hover:border-primary-500/50'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side - Details */}
            <div className="lg:w-1/2 p-6">
              <div className="space-y-6">
                {/* Product info */}
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-sm text-monitor-muted">{product.brand}</span>
                    {product.tags && product.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-1 bg-primary-600/10 text-primary-400 rounded text-xs border border-primary-500/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h1 className="text-3xl font-bold text-monitor-text mb-4">
                    {product.name}
                  </h1>
                  
                  {/* Rating and AI Score */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center">
                      <StarIcon className="h-5 w-5 text-monitor-warning" />
                      <span className="ml-1 text-monitor-text font-medium">{product.rating}</span>
                      <span className="ml-1 text-monitor-muted text-sm">({product.reviewCount} reviews)</span>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(product.score)}`}>
                      {product.score}/100 AI Score
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center space-x-4 mb-6">
                    {product.originalPrice && product.discount && (
                      <span className="text-lg text-monitor-muted line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="text-3xl font-bold text-primary-400">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.discount && (
                      <span className="bg-monitor-success/20 text-monitor-success px-3 py-1 rounded-full text-sm font-semibold border border-monitor-success/30">
                        {product.discount}% OFF
                      </span>
                    )}
                  </div>

                  {/* Key features */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {product.emi && (
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary-600/20 rounded-lg flex items-center justify-center border border-primary-500/30">
                          <span className="text-primary-400 text-xs font-bold">₹</span>
                        </div>
                        <div>
                          <div className="text-xs text-monitor-muted">EMI</div>
                          <div className="text-sm font-medium text-monitor-text">{product.emi}</div>
                        </div>
                      </div>
                    )}
                    {product.deliveryTime && (
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-monitor-success/20 rounded-lg flex items-center justify-center border border-monitor-success/30">
                          <TruckIcon className="h-4 w-4 text-monitor-success" />
                        </div>
                        <div>
                          <div className="text-xs text-monitor-muted">Delivery</div>
                          <div className="text-sm font-medium text-monitor-text">{product.deliveryTime}</div>
                        </div>
                      </div>
                    )}
                    {product.warranty && (
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-monitor-accent/20 rounded-lg flex items-center justify-center border border-monitor-accent/30">
                          <ShieldCheckIcon className="h-4 w-4 text-monitor-accent" />
                        </div>
                        <div>
                          <div className="text-xs text-monitor-muted">Warranty</div>
                          <div className="text-sm font-medium text-monitor-text">{product.warranty}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-xl hover:bg-primary-700 transition-colors font-semibold shadow-monitor-glow flex items-center justify-center space-x-2">
                    <ShoppingCartIcon className="h-5 w-5" />
                    <span>Add to Cart</span>
                  </button>
                  <button className="p-3 border border-monitor-border text-monitor-muted hover:text-monitor-error hover:border-monitor-error rounded-xl transition-colors">
                    <HeartIcon className="h-5 w-5" />
                  </button>
                  <button className="p-3 border border-monitor-border text-monitor-muted hover:text-primary-400 hover:border-primary-500 rounded-xl transition-colors">
                    <ShareIcon className="h-5 w-5" />
                  </button>
                </div>

                {/* Tabs */}
                <div className="border-t border-monitor-border pt-6">
                  <div className="flex space-x-1 mb-6">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          activeTab === tab.id
                            ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
                            : 'text-monitor-muted hover:text-monitor-text hover:bg-monitor-surface'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab content */}
                  <div className="min-h-[200px]">
                    {activeTab === 'overview' && (
                      <div className="space-y-6">
                        {/* AI Explanation */}
                        <div className="bg-primary-600/10 border border-primary-500/30 rounded-xl p-4">
                          <h4 className="font-semibold text-primary-400 mb-2">AI Recommendation</h4>
                          <p className="text-monitor-muted">{product.explanation}</p>
                        </div>

                        {/* Pros and Cons */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold text-monitor-success mb-3">Pros</h4>
                            <ul className="space-y-2">
                              {product.pros.map((pro, idx) => (
                                <li key={idx} className="flex items-center text-sm text-monitor-success">
                                  <CheckIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                                  {pro}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-monitor-error mb-3">Cons</h4>
                            <ul className="space-y-2">
                              {product.cons.map((con, idx) => (
                                <li key={idx} className="flex items-center text-sm text-monitor-error">
                                  <XMarkIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                                  {con}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'specifications' && (
                      <div className="space-y-4">
                        <h4 className="font-semibold text-monitor-text mb-4">Technical Specifications</h4>
                        <div className="grid grid-cols-1 gap-3">
                          {product.specifications && Object.entries(product.specifications).map(([key, value]) => (
                            <div key={key} className="flex justify-between py-2 border-b border-monitor-border">
                              <span className="text-monitor-muted capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                              <span className="text-monitor-text font-medium">{value as string}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'reviews' && (
                      <div className="space-y-4">
                        <h4 className="font-semibold text-monitor-text mb-4">Customer Reviews</h4>
                        <div className="text-center text-monitor-muted py-8">
                          <p>Review integration coming soon...</p>
                        </div>
                      </div>
                    )}

                    {activeTab === 'comparison' && (
                      <div className="space-y-4">
                        <h4 className="font-semibold text-monitor-text mb-4">Compare with Similar Products</h4>
                        <div className="text-center text-monitor-muted py-8">
                          <p>Comparison feature coming soon...</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}