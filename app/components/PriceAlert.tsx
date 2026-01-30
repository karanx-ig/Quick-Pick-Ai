'use client'

import { useState } from 'react'
import { BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { CheckCircleIcon } from '@heroicons/react/24/solid'

interface PriceAlertProps {
  productId: number
  productName: string
  currentPrice: number
  onSetAlert?: (productId: number, targetPrice: number) => void
}

export default function PriceAlert({ 
  productId, 
  productName, 
  currentPrice, 
  onSetAlert 
}: PriceAlertProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [targetPrice, setTargetPrice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!targetPrice || parseFloat(targetPrice) >= currentPrice) return

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Save to localStorage (in real app, this would be an API call)
    const alerts = JSON.parse(localStorage.getItem('smartbuy-price-alerts') || '[]')
    const newAlert = {
      productId,
      productName,
      targetPrice: parseFloat(targetPrice),
      currentPrice,
      createdAt: new Date().toISOString()
    }
    alerts.push(newAlert)
    localStorage.setItem('smartbuy-price-alerts', JSON.stringify(alerts))
    
    onSetAlert?.(productId, parseFloat(targetPrice))
    
    setIsSubmitting(false)
    setIsSuccess(true)
    
    setTimeout(() => {
      setIsSuccess(false)
      setIsOpen(false)
      setTargetPrice('')
    }, 2000)
  }

  const suggestedPrices = [
    Math.round(currentPrice * 0.9),
    Math.round(currentPrice * 0.8),
    Math.round(currentPrice * 0.7)
  ]

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center space-x-2 px-4 py-2 border border-monitor-border text-monitor-muted hover:text-primary-400 hover:border-primary-500 rounded-lg transition-colors"
      >
        <BellIcon className="h-5 w-5" />
        <span className="text-sm font-medium">Set Price Alert</span>
      </button>
    )
  }

  return (
    <div className="bg-monitor-card border border-monitor-border rounded-xl p-6 shadow-monitor-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-monitor-text flex items-center space-x-2">
          <BellIcon className="h-5 w-5 text-primary-400" />
          <span>Price Alert</span>
        </h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-monitor-muted hover:text-monitor-text transition-colors"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      {isSuccess ? (
        <div className="text-center py-6">
          <CheckCircleIcon className="h-12 w-12 text-monitor-success mx-auto mb-4" />
          <h4 className="text-lg font-semibold text-monitor-text mb-2">
            Alert Set Successfully!
          </h4>
          <p className="text-monitor-muted">
            We'll notify you when the price drops to ₹{targetPrice}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-monitor-text mb-2">
              Current Price: ₹{currentPrice.toLocaleString('en-IN')}
            </label>
            <p className="text-sm text-monitor-muted mb-4">
              Get notified when the price drops below your target
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-monitor-text mb-2">
              Target Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-monitor-muted">₹</span>
              <input
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                placeholder="Enter target price"
                className="w-full pl-8 pr-4 py-3 bg-monitor-surface border border-monitor-border rounded-lg text-monitor-text placeholder-monitor-muted focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                max={currentPrice - 1}
                min="1"
                required
              />
            </div>
            {targetPrice && parseFloat(targetPrice) >= currentPrice && (
              <p className="text-sm text-monitor-error mt-1">
                Target price must be lower than current price
              </p>
            )}
          </div>

          <div>
            <p className="text-sm text-monitor-muted mb-2">Quick suggestions:</p>
            <div className="flex space-x-2">
              {suggestedPrices.map((price) => (
                <button
                  key={price}
                  type="button"
                  onClick={() => setTargetPrice(price.toString())}
                  className="px-3 py-1 bg-primary-600/10 text-primary-400 rounded-lg text-sm hover:bg-primary-600/20 transition-colors border border-primary-500/30"
                >
                  ₹{price.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              disabled={isSubmitting || !targetPrice || parseFloat(targetPrice) >= currentPrice}
              className="flex-1 bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-monitor-glow"
            >
              {isSubmitting ? 'Setting Alert...' : 'Set Price Alert'}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-6 py-3 border border-monitor-border text-monitor-muted hover:text-monitor-text hover:bg-monitor-surface rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}