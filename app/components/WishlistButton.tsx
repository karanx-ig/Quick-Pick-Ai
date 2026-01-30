'use client'

import { useState, useEffect } from 'react'
import { HeartIcon } from '@heroicons/react/24/solid'
import { HeartIcon as HeartOutlineIcon } from '@heroicons/react/24/outline'

interface WishlistButtonProps {
  productId: number
  productName: string
  className?: string
  onToggle?: (productId: number, isWishlisted: boolean) => void
}

export default function WishlistButton({ 
  productId, 
  productName, 
  className = '', 
  onToggle 
}: WishlistButtonProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    // Check if product is in wishlist from localStorage
    const wishlist = JSON.parse(localStorage.getItem('smartbuy-wishlist') || '[]')
    setIsWishlisted(wishlist.includes(productId))
  }, [productId])

  const toggleWishlist = () => {
    setIsAnimating(true)
    
    const wishlist = JSON.parse(localStorage.getItem('smartbuy-wishlist') || '[]')
    let newWishlist
    let newIsWishlisted

    if (isWishlisted) {
      newWishlist = wishlist.filter((id: number) => id !== productId)
      newIsWishlisted = false
    } else {
      newWishlist = [...wishlist, productId]
      newIsWishlisted = true
    }

    localStorage.setItem('smartbuy-wishlist', JSON.stringify(newWishlist))
    setIsWishlisted(newIsWishlisted)
    
    // Trigger callback if provided
    onToggle?.(productId, newIsWishlisted)

    // Reset animation after a short delay
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <button
      onClick={toggleWishlist}
      className={`group relative transition-all duration-200 ${className}`}
      title={isWishlisted ? `Remove ${productName} from wishlist` : `Add ${productName} to wishlist`}
    >
      <div className={`transition-transform duration-300 ${isAnimating ? 'scale-125' : 'scale-100'}`}>
        {isWishlisted ? (
          <HeartIcon className={`h-6 w-6 text-monitor-error transition-colors duration-200 ${
            isAnimating ? 'animate-pulse' : ''
          }`} />
        ) : (
          <HeartOutlineIcon className="h-6 w-6 text-monitor-muted group-hover:text-monitor-error transition-colors duration-200" />
        )}
      </div>
      
      {/* Floating hearts animation */}
      {isAnimating && isWishlisted && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute top-0 left-1/2 transform -translate-x-1/2 animate-float"
              style={{
                animationDelay: `${i * 100}ms`,
                animationDuration: '1s',
                animationFillMode: 'forwards'
              }}
            >
              <HeartIcon className="h-3 w-3 text-monitor-error opacity-80" />
            </div>
          ))}
        </div>
      )}
    </button>
  )
}