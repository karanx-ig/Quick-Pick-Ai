'use client'

import { useState } from 'react'
import { MagnifyingGlassIcon, SparklesIcon, MicrophoneIcon } from '@heroicons/react/24/outline'

interface SearchBarProps {
  onSearch: (query: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  const suggestions = [
    "Best laptop under ₹80,000",
    "Gaming headphones with good mic",
    "Smartphone with best camera under ₹50,000",
    "Wireless earbuds for running under ₹15,000"
  ]

  const trendingSearches = [
    { query: "iPhone 15 vs Samsung S24", trend: "🔥" },
    { query: "Best budget laptops 2024", trend: "📈" },
    { query: "Wireless earbuds under ₹5000", trend: "⭐" },
    { query: "Gaming chairs under ₹20000", trend: "🎮" }
  ]

  return (
    <div className="py-20 bg-monitor-surface relative overflow-hidden border-t border-monitor-border">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-monitor-bg/50 to-monitor-card/50"></div>
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-monitor-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="relative max-w-5xl mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center px-6 py-3 bg-monitor-card/50 backdrop-blur-sm rounded-full text-primary-400 text-sm font-medium mb-8 border border-monitor-border hover:bg-monitor-card/70 transition-all duration-300 hover:scale-105">
            <SparklesIcon className="h-5 w-5 mr-2" />
            Powered by Advanced AI Technology
            <div className="ml-2 w-2 h-2 bg-monitor-success rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-monitor-text mb-6">
            What are you looking for?
          </h2>
          <p className="text-xl text-monitor-muted max-w-3xl mx-auto leading-relaxed">
            Describe what you need in natural language, and our AI will find the best options with Indian pricing and local insights
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-12 animate-slide-up">
          <div className={`relative transition-all duration-500 ${
            isFocused ? 'transform scale-105' : ''
          }`}>
            <div className={`relative bg-monitor-card rounded-3xl shadow-monitor-card border-2 transition-all duration-300 overflow-hidden ${
              isFocused ? 'border-primary-500 shadow-monitor-glow' : 'border-monitor-border'
            }`}>
              {/* Shimmer effect */}
              <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-primary-500/10 to-transparent transform -skew-x-12 transition-all duration-1000 ${
                isFocused ? 'translate-x-full' : '-translate-x-full'
              }`}></div>
              
              <div className="flex items-center">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="e.g., Best laptop for programming under ₹1,20,000"
                  className="flex-1 px-8 py-6 text-lg bg-transparent rounded-3xl outline-none placeholder-monitor-muted text-monitor-text"
                />
                
                <div className="flex items-center space-x-2 pr-4">
                  <button
                    type="button"
                    className="p-3 text-monitor-muted hover:text-primary-400 hover:bg-primary-500/10 rounded-xl transition-all duration-200"
                    title="Voice Search"
                  >
                    <MicrophoneIcon className="h-6 w-6" />
                  </button>
                  
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-primary-600 to-monitor-accent text-white p-4 rounded-2xl hover:from-primary-700 hover:to-primary-500 transition-all duration-200 shadow-monitor-glow hover:shadow-monitor-glow hover:scale-110 active:scale-95 group"
                  >
                    <MagnifyingGlassIcon className="h-7 w-7 group-hover:scale-110 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Search indicator */}
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-monitor-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-monitor-success rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        </form>

        {/* Search Suggestions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
          {/* Popular Searches */}
          <div>
            <h3 className="text-lg font-semibold text-monitor-text mb-4 flex items-center">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
              Popular searches
            </h3>
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setQuery(suggestion)
                    onSearch(suggestion)
                  }}
                  className="w-full text-left px-6 py-4 bg-monitor-card/50 hover:bg-monitor-card/70 text-monitor-muted hover:text-primary-400 rounded-2xl text-sm font-medium transition-all duration-300 hover:scale-105 shadow-monitor-card border border-monitor-border hover:border-primary-500/30 group"
                >
                  <div className="flex items-center justify-between">
                    <span>{suggestion}</span>
                    <MagnifyingGlassIcon className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Trending Searches */}
          <div>
            <h3 className="text-lg font-semibold text-monitor-text mb-4 flex items-center">
              <span className="w-2 h-2 bg-monitor-accent rounded-full mr-3"></span>
              Trending now
            </h3>
            <div className="space-y-3">
              {trendingSearches.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setQuery(item.query)
                    onSearch(item.query)
                  }}
                  className="w-full text-left px-6 py-4 bg-gradient-to-r from-monitor-accent/10 to-primary-500/10 hover:from-monitor-accent/20 hover:to-primary-500/20 text-monitor-muted hover:text-monitor-accent rounded-2xl text-sm font-medium transition-all duration-300 hover:scale-105 shadow-monitor-card border border-monitor-border hover:border-monitor-accent/30 group"
                >
                  <div className="flex items-center justify-between">
                    <span>{item.query}</span>
                    <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                      {item.trend}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fade-in">
          {[
            { icon: '🤖', title: 'AI Powered', subtitle: 'Advanced algorithms' },
            { icon: '🇮🇳', title: 'Indian Pricing', subtitle: 'Local market focus' },
            { icon: '⚡', title: '10K+ Products', subtitle: 'Vast selection' },
            { icon: '🔒', title: '24/7 Available', subtitle: 'Always here to help' }
          ].map((item, index) => (
            <div key={index} className="group hover-lift">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-monitor-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-monitor-card border border-monitor-border">
                <span className="text-2xl">{item.icon}</span>
              </div>
              <h4 className="font-semibold text-monitor-text mb-1">{item.title}</h4>
              <p className="text-sm text-monitor-muted">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}