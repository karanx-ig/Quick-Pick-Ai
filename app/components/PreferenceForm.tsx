'use client'

import { useState } from 'react'
import { ChevronLeftIcon } from '@heroicons/react/24/outline'
import LoadingScreen from './LoadingScreen'

interface PreferenceFormProps {
  category: string
  searchQuery: string
  onSubmit: (preferences: any) => void
  onBack: () => void
}

export default function PreferenceForm({ category, searchQuery, onSubmit, onBack }: PreferenceFormProps) {
  const [preferences, setPreferences] = useState({
    budget: { min: 0, max: 1000 },
    brands: [],
    features: [],
    usage: '',
    priority: 'balanced' // balanced, price, quality, features
  })

  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    onSubmit(preferences)
  }

  const budgetRanges = [
    { label: 'Under ₹8,000', min: 0, max: 8000 },
    { label: '₹8,000 - ₹40,000', min: 8000, max: 40000 },
    { label: '₹40,000 - ₹80,000', min: 40000, max: 80000 },
    { label: '₹80,000 - ₹1,60,000', min: 80000, max: 160000 },
    { label: 'Above ₹1,60,000', min: 160000, max: 800000 }
  ]

  const popularBrands = {
    electronics: ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Realme', 'Vivo', 'Oppo', 'Dell', 'HP', 'Lenovo', 'Asus'],
    home: ['LG', 'Samsung', 'Whirlpool', 'Godrej', 'Haier', 'Bosch', 'IFB', 'Voltas'],
    fashion: ['Nike', 'Adidas', 'Puma', 'Reebok', 'Levi\'s', 'Allen Solly', 'Peter England', 'Van Heusen'],
    sports: ['Nike', 'Adidas', 'Puma', 'Reebok', 'Under Armour', 'Decathlon', 'Nivia', 'Cosco'],
    books: ['Penguin', 'Harper Collins', 'Rupa Publications', 'Orient BlackSwan', 'McGraw Hill', 'Pearson'],
    automotive: ['Bosch', 'Michelin', 'MRF', 'CEAT', 'JK Tyre', 'TVS', 'Bajaj', 'Hero']
  }

  const features = {
    electronics: ['Wireless', 'Fast Charging', 'Water Resistant', 'Long Battery Life', 'High Resolution', 'Lightweight'],
    home: ['Energy Efficient', 'Dishwasher Safe', 'Compact Size', 'Smart Features', 'Easy to Clean'],
    fashion: ['Comfortable', 'Durable', 'Breathable', 'Stylish', 'Versatile', 'Easy Care'],
    sports: ['Lightweight', 'Durable', 'Comfortable', 'Weather Resistant', 'Adjustable', 'Portable'],
    books: ['Bestseller', 'Award Winner', 'Series', 'Illustrated', 'Educational', 'Fiction'],
    automotive: ['Easy Installation', 'Universal Fit', 'Weather Resistant', 'Durable', 'Warranty']
  }

  const usageTypes = {
    electronics: ['Gaming', 'Work/Study', 'Entertainment', 'Photography', 'Travel', 'Everyday Use'],
    home: ['Daily Cooking', 'Entertaining', 'Small Kitchen', 'Professional Use', 'Family Use'],
    fashion: ['Casual', 'Work', 'Sports', 'Formal', 'Travel', 'Special Occasions'],
    sports: ['Beginner', 'Intermediate', 'Professional', 'Casual', 'Competitive', 'Fitness'],
    books: ['Entertainment', 'Education', 'Reference', 'Collection', 'Gift', 'Research'],
    automotive: ['Daily Driving', 'Long Distance', 'City Driving', 'Off-Road', 'Performance', 'Maintenance']
  }

  const currentBrands = popularBrands[category as keyof typeof popularBrands] || []
  const currentFeatures = features[category as keyof typeof features] || []
  const currentUsageTypes = usageTypes[category as keyof typeof usageTypes] || []

  if (isLoading) {
    return <LoadingScreen message="Analyzing Your Preferences" />
  }

  return (
    <div className="min-h-screen bg-monitor-bg py-8">
      <div className="max-w-4xl mx-auto px-4">
        <button
          onClick={onBack}
          className="flex items-center text-primary-400 hover:text-primary-300 mb-8 px-4 py-2 rounded-lg hover:bg-monitor-card/50 transition-all duration-200 border border-monitor-border bg-monitor-card/30"
        >
          <ChevronLeftIcon className="h-6 w-6 mr-1" />
          Back to search
        </button>

        <div className="bg-monitor-card border border-monitor-border rounded-2xl p-8 animate-fade-in shadow-monitor-card">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
              Tell us your preferences
            </h1>
            {searchQuery && (
              <div className="inline-block bg-primary-600/20 text-primary-400 px-4 py-2 rounded-lg text-sm font-medium mb-2 border border-primary-500/30">
                Searching for: "{searchQuery}"
              </div>
            )}
            {category && (
              <div className="inline-block bg-monitor-success/20 text-monitor-success px-4 py-2 rounded-lg text-sm font-medium border border-monitor-success/30">
                Category: <span className="capitalize">{category}</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Budget Range */}
            <div className="animate-slide-up">
              <h3 className="text-xl font-semibold text-monitor-text mb-6 flex items-center">
                <span className="w-8 h-8 bg-primary-600/20 rounded-lg flex items-center justify-center text-primary-400 font-bold text-sm mr-3 border border-primary-500/30">1</span>
                Budget Range
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {budgetRanges.map((range) => (
                  <button
                    key={range.label}
                    type="button"
                    onClick={() => setPreferences(prev => ({ ...prev, budget: { min: range.min, max: range.max } }))}
                    className={`p-4 rounded-xl border-2 text-sm font-semibold transition-all duration-200 hover:scale-105 ${
                      preferences.budget.min === range.min && preferences.budget.max === range.max
                        ? 'border-primary-500 bg-primary-600/20 text-primary-400 shadow-monitor-glow'
                        : 'border-monitor-border hover:border-primary-500/50 hover:bg-primary-600/10 text-monitor-muted hover:text-monitor-text'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Preferences */}
            {currentBrands.length > 0 && (
              <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
                <h3 className="text-xl font-semibold text-monitor-text mb-6 flex items-center">
                  <span className="w-8 h-8 bg-primary-600/20 rounded-lg flex items-center justify-center text-primary-400 font-bold text-sm mr-3 border border-primary-500/30">2</span>
                  Preferred Brands <span className="text-sm font-normal text-monitor-muted ml-2">(Optional)</span>
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {currentBrands.map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => {
                        const newBrands = preferences.brands.includes(brand)
                          ? preferences.brands.filter(b => b !== brand)
                          : [...preferences.brands, brand]
                        setPreferences(prev => ({ ...prev, brands: newBrands }))
                      }}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all duration-200 hover:scale-105 ${
                        preferences.brands.includes(brand)
                          ? 'border-primary-500 bg-primary-600/20 text-primary-400 shadow-monitor-glow'
                          : 'border-monitor-border hover:border-primary-500/50 hover:bg-primary-600/10 text-monitor-muted hover:text-monitor-text'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features */}
            {currentFeatures.length > 0 && (
              <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
                <h3 className="text-xl font-semibold text-monitor-text mb-6 flex items-center">
                  <span className="w-8 h-8 bg-primary-600/20 rounded-lg flex items-center justify-center text-primary-400 font-bold text-sm mr-3 border border-primary-500/30">3</span>
                  Important Features
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {currentFeatures.map((feature) => (
                    <button
                      key={feature}
                      type="button"
                      onClick={() => {
                        const newFeatures = preferences.features.includes(feature)
                          ? preferences.features.filter(f => f !== feature)
                          : [...preferences.features, feature]
                        setPreferences(prev => ({ ...prev, features: newFeatures }))
                      }}
                      className={`p-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 hover:scale-105 text-left ${
                        preferences.features.includes(feature)
                          ? 'border-primary-500 bg-primary-600/20 text-primary-400 shadow-monitor-glow'
                          : 'border-monitor-border hover:border-primary-500/50 hover:bg-primary-600/10 text-monitor-muted hover:text-monitor-text'
                      }`}
                    >
                      {feature}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Usage Type */}
            {currentUsageTypes.length > 0 && (
              <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
                <h3 className="text-xl font-semibold text-monitor-text mb-6 flex items-center">
                  <span className="w-8 h-8 bg-primary-600/20 rounded-lg flex items-center justify-center text-primary-400 font-bold text-sm mr-3 border border-primary-500/30">4</span>
                  Primary Usage
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {currentUsageTypes.map((usage) => (
                    <button
                      key={usage}
                      type="button"
                      onClick={() => setPreferences(prev => ({ ...prev, usage }))}
                      className={`p-4 rounded-xl border-2 text-sm font-medium transition-all duration-200 hover:scale-105 ${
                        preferences.usage === usage
                          ? 'border-primary-500 bg-primary-600/20 text-primary-400 shadow-monitor-glow'
                          : 'border-monitor-border hover:border-primary-500/50 hover:bg-primary-600/10 text-monitor-muted hover:text-monitor-text'
                      }`}
                    >
                      {usage}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Priority */}
            <div className="animate-slide-up" style={{ animationDelay: '400ms' }}>
              <h3 className="text-xl font-semibold text-monitor-text mb-6 flex items-center">
                <span className="w-8 h-8 bg-primary-600/20 rounded-lg flex items-center justify-center text-primary-400 font-bold text-sm mr-3 border border-primary-500/30">5</span>
                What matters most to you?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { id: 'price', label: 'Best Price', desc: 'Most affordable options within budget', icon: '💰' },
                  { id: 'quality', label: 'Best Quality', desc: 'Premium materials & build quality', icon: '⭐' },
                  { id: 'features', label: 'Most Features', desc: 'Feature-rich products with latest tech', icon: '🚀' },
                  { id: 'balanced', label: 'Balanced', desc: 'Best overall value for money', icon: '⚖️' }
                ].map((priority) => (
                  <button
                    key={priority.id}
                    type="button"
                    onClick={() => setPreferences(prev => ({ ...prev, priority: priority.id }))}
                    className={`p-6 rounded-xl border-2 text-left transition-all duration-200 hover:scale-105 ${
                      preferences.priority === priority.id
                        ? 'border-primary-500 bg-primary-600/20 shadow-monitor-glow'
                        : 'border-monitor-border hover:border-primary-500/50 hover:bg-primary-600/10'
                    }`}
                  >
                    <div className="text-2xl mb-2">{priority.icon}</div>
                    <div className="font-semibold text-monitor-text mb-1">{priority.label}</div>
                    <div className="text-sm text-monitor-muted">{priority.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8 animate-slide-up" style={{ animationDelay: '500ms' }}>
              <button
                type="submit"
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold text-lg py-4 rounded-xl transition-all duration-200 shadow-monitor-glow hover:shadow-monitor-glow hover:scale-105"
              >
                Get AI Recommendations
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}