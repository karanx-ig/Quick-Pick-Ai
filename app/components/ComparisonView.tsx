'use client'

import { useRouter } from 'next/navigation'
import { ChevronLeftIcon, StarIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/solid'

interface Product {
  id: number
  name: string
  price: number
  rating: number
  score: number
  image: string
  explanation: string
  pros: string[]
  cons: string[]
}

interface ComparisonViewProps {
  products: Product[]
  onBack: () => void
}

export default function ComparisonView({ products, onBack }: ComparisonViewProps) {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }
  const comparisonData = [
    { label: 'Price', key: 'price', type: 'currency' },
    { label: 'AI Score', key: 'score', type: 'score' },
    { label: 'User Rating', key: 'rating', type: 'rating' },
    { label: 'Display Size', values: ['6.1"', '6.7"'] },
    { label: 'Storage', values: ['128GB', '256GB'] },
    { label: 'Camera', values: ['48MP Triple', '50MP Quad'] },
    { label: 'Battery', values: ['3200mAh', '4000mAh'] },
    { label: 'Processor', values: ['A17 Pro', 'Snapdragon 8 Gen 3'] },
    { label: 'RAM', values: ['8GB', '12GB'] },
    { label: 'Weight', values: ['187g', '195g'] },
    { label: 'Water Resistance', values: ['IP68', 'IP68'] },
    { label: 'Wireless Charging', values: ['Yes', 'Yes'] }
  ]

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-monitor-success bg-monitor-success/20 border border-monitor-success/30'
    if (score >= 80) return 'text-primary-400 bg-primary-600/20 border border-primary-500/30'
    if (score >= 70) return 'text-monitor-warning bg-monitor-warning/20 border border-monitor-warning/30'
    return 'text-monitor-error bg-monitor-error/20 border border-monitor-error/30'
  }

  const getBestValue = (values: any[], type: string) => {
    if (type === 'price') return Math.min(...values)
    if (type === 'score' || type === 'rating') return Math.max(...values)
    return null
  }

  return (
    <div className="min-h-screen bg-monitor-bg py-8">
      <div className="max-w-7xl mx-auto px-4">
        <button
          onClick={onBack}
          className="flex items-center text-primary-400 hover:text-primary-300 mb-8 px-4 py-2 rounded-lg hover:bg-monitor-card/50 transition-all duration-200 border border-monitor-border bg-monitor-card/30"
        >
          <ChevronLeftIcon className="h-6 w-6 mr-1" />
          Back to recommendations
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-monitor-text mb-2">
            Product Comparison
          </h1>
          <p className="text-monitor-muted">
            Side-by-side comparison of your selected products
          </p>
        </div>

        <div className="bg-monitor-card border border-monitor-border rounded-xl shadow-monitor-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Product Headers */}
              <thead>
                <tr className="border-b border-monitor-border">
                  <th className="text-left p-6 w-48">
                    <div className="text-lg font-semibold text-monitor-text">Features</div>
                  </th>
                  {products.map((product) => (
                    <th key={product.id} className="text-center p-6 min-w-80">
                      <div className="space-y-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-24 h-24 object-cover rounded-lg mx-auto border border-monitor-border"
                        />
                        <div>
                          <h3 className="font-bold text-lg text-monitor-text mb-2">
                            {product.name}
                          </h3>
                          <div className="space-y-2">
                            <div className="text-2xl font-bold text-primary-400">
                              ₹{product.price.toLocaleString('en-IN')}
                            </div>
                            <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(product.score)}`}>
                              {product.score}/100 AI Score
                            </div>
                          </div>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {/* AI Recommendations */}
                <tr className="border-b border-monitor-border bg-primary-600/10">
                  <td className="p-6 font-semibold text-monitor-text">
                    AI Recommendation
                  </td>
                  {products.map((product) => (
                    <td key={product.id} className="p-6">
                      <div className="bg-monitor-card rounded-lg p-4 border-l-4 border-primary-500">
                        <p className="text-sm text-monitor-muted">{product.explanation}</p>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Comparison Rows */}
                {comparisonData.map((row, index) => {
                  const values = row.values || products.map(p => p[row.key as keyof Product])
                  const bestValue = getBestValue(values, row.type || '')

                  return (
                    <tr key={index} className={`border-b border-monitor-border ${index % 2 === 0 ? 'bg-monitor-bg/50' : 'bg-monitor-card/30'}`}>
                      <td className="p-6 font-medium text-monitor-text">
                        {row.label}
                      </td>
                      {values.map((value, idx) => (
                        <td key={idx} className="p-6 text-center">
                          <div className={`inline-block ${
                            bestValue !== null && value === bestValue 
                              ? 'bg-monitor-success/20 text-monitor-success px-3 py-1 rounded-full font-semibold border border-monitor-success/30' 
                              : 'text-monitor-muted'
                          }`}>
                            {row.type === 'currency' && '₹'}
                            {row.type === 'currency' ? value.toLocaleString('en-IN') : value}
                            {row.type === 'rating' && (
                              <StarIcon className="h-5 w-5 text-monitor-warning inline ml-1" />
                            )}
                            {row.type === 'score' && '/100'}
                          </div>
                        </td>
                      ))}
                    </tr>
                  )
                })}

                {/* Pros and Cons */}
                <tr className="border-b border-monitor-border">
                  <td className="p-6 font-medium text-monitor-text">
                    Pros & Cons
                  </td>
                  {products.map((product) => (
                    <td key={product.id} className="p-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-monitor-success mb-2">Pros</h4>
                          <ul className="space-y-1">
                            {product.pros.slice(0, 3).map((pro, idx) => (
                              <li key={idx} className="flex items-center text-sm text-monitor-success">
                                <CheckIcon className="h-5 w-5 mr-2 flex-shrink-0" />
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-monitor-error mb-2">Cons</h4>
                          <ul className="space-y-1">
                            {product.cons.slice(0, 2).map((con, idx) => (
                              <li key={idx} className="flex items-center text-sm text-monitor-error">
                                <XMarkIcon className="h-5 w-5 mr-2 flex-shrink-0" />
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Action Buttons */}
                <tr>
                  <td className="p-6 font-medium text-monitor-text">
                    Actions
                  </td>
                  {products.map((product) => (
                    <td key={product.id} className="p-6">
                      <div className="space-y-3">
                        <button 
                          onClick={() => handleNavigation('/checkout')}
                          className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors shadow-monitor-glow"
                        >
                          Buy Now
                        </button>
                        <button 
                          onClick={() => handleNavigation('/product-details')}
                          className="w-full border border-monitor-border text-monitor-muted py-2 px-4 rounded-lg hover:bg-monitor-card/50 hover:text-monitor-text transition-colors"
                        >
                          View Details
                        </button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Winner Recommendation */}
        <div className="mt-8 bg-gradient-to-r from-monitor-success/10 to-primary-600/10 rounded-xl p-8 border border-monitor-success/30">
          <div className="text-center">
            <div className="w-16 h-16 bg-monitor-success rounded-full flex items-center justify-center mx-auto mb-4 shadow-monitor-glow">
              <CheckIcon className="h-9 w-9 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-monitor-text mb-2">
              AI Winner: {products[0]?.name}
            </h2>
            <p className="text-monitor-muted mb-4">
              Based on your preferences and our analysis, this product offers the best overall value.
            </p>
            <button 
              onClick={() => handleNavigation('/checkout')}
              className="bg-monitor-success text-white px-8 py-3 rounded-lg font-semibold hover:bg-monitor-success/90 transition-colors shadow-monitor-glow"
            >
              Choose This Product
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}