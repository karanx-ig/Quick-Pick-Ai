'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '../components/Header'
import { 
  DevicePhoneMobileIcon,
  HomeIcon,
  UserIcon,
  TrophyIcon,
  BookOpenIcon,
  TruckIcon,
  SparklesIcon,
  ArrowRightIcon,
  StarIcon,
  TagIcon
} from '@heroicons/react/24/outline'

const CategoriesPage = () => {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }

  const categories = [
    {
      id: 'electronics',
      name: 'Electronics',
      icon: DevicePhoneMobileIcon,
      description: 'Latest smartphones, laptops, tablets, and cutting-edge gadgets with AI recommendations',
      gradient: 'from-blue-500 to-cyan-500',
      products: [
        { name: 'iPhone 15 Pro', price: '₹1,34,900', rating: 4.8 },
        { name: 'Samsung Galaxy S24', price: '₹79,999', rating: 4.6 },
        { name: 'MacBook Air M3', price: '₹1,14,900', rating: 4.9 },
        { name: 'Dell XPS 13', price: '₹89,990', rating: 4.5 },
        { name: 'iPad Pro 12.9"', price: '₹1,12,900', rating: 4.7 },
        { name: 'Sony WH-1000XM5', price: '₹29,990', rating: 4.8 }
      ],
      priceRange: '₹5,000 - ₹2,00,000',
      popularBrands: ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Dell', 'HP', 'Sony', 'Canon'],
      totalProducts: '15,000+'
    },
    {
      id: 'home',
      name: 'Home & Kitchen',
      icon: HomeIcon,
      description: 'Smart appliances, furniture, and essential home products for modern living',
      gradient: 'from-green-500 to-emerald-500',
      products: [
        { name: 'LG 260L Refrigerator', price: '₹28,990', rating: 4.4 },
        { name: 'Samsung 7kg Washing Machine', price: '₹24,990', rating: 4.3 },
        { name: 'Voltas 1.5 Ton AC', price: '₹32,990', rating: 4.2 },
        { name: 'IFB 25L Microwave', price: '₹12,990', rating: 4.5 },
        { name: 'Godrej 3-Door Wardrobe', price: '₹18,999', rating: 4.1 },
        { name: 'Prestige Induction Cooktop', price: '₹3,299', rating: 4.6 }
      ],
      priceRange: '₹1,000 - ₹1,50,000',
      popularBrands: ['LG', 'Samsung', 'Whirlpool', 'Godrej', 'Haier', 'Bosch', 'IFB', 'Voltas'],
      totalProducts: '8,500+'
    },
    {
      id: 'fashion',
      name: 'Fashion',
      icon: UserIcon,
      description: 'Trendy clothing, premium footwear, and stylish accessories for every occasion',
      gradient: 'from-purple-500 to-pink-500',
      products: [
        { name: 'Nike Air Force 1', price: '₹7,495', rating: 4.7 },
        { name: 'Levi\'s 511 Slim Jeans', price: '₹3,999', rating: 4.5 },
        { name: 'Allen Solly Formal Shirt', price: '₹1,799', rating: 4.3 },
        { name: 'Fossil Gen 6 Smartwatch', price: '₹22,995', rating: 4.4 },
        { name: 'Puma Sports T-Shirt', price: '₹1,299', rating: 4.2 },
        { name: 'VIP Skybags Backpack', price: '₹2,199', rating: 4.1 }
      ],
      priceRange: '₹299 - ₹50,000',
      popularBrands: ['Nike', 'Adidas', 'Levi\'s', 'Allen Solly', 'Peter England', 'Van Heusen', 'Puma', 'Reebok'],
      totalProducts: '12,000+'
    },
    {
      id: 'sports',
      name: 'Sports & Fitness',
      icon: TrophyIcon,
      description: 'Professional sports equipment, fitness gear, and athletic wear for peak performance',
      gradient: 'from-orange-500 to-red-500',
      products: [
        { name: 'Decathlon Treadmill', price: '₹45,999', rating: 4.3 },
        { name: 'Nike Revolution 6', price: '₹4,995', rating: 4.5 },
        { name: 'Fitbit Charge 5', price: '₹19,999', rating: 4.6 },
        { name: 'Strauss Yoga Mat', price: '₹1,299', rating: 4.2 },
        { name: 'MuscleBlaze Whey Protein', price: '₹3,499', rating: 4.4 },
        { name: 'Yonex Badminton Racket', price: '₹2,899', rating: 4.7 }
      ],
      priceRange: '₹199 - ₹1,00,000',
      popularBrands: ['Nike', 'Adidas', 'Puma', 'Reebok', 'Decathlon', 'Nivia', 'Yonex', 'MuscleBlaze'],
      totalProducts: '6,800+'
    },
    {
      id: 'books',
      name: 'Books & Media',
      icon: BookOpenIcon,
      description: 'Bestselling books, educational content, movies, and digital media collection',
      gradient: 'from-indigo-500 to-purple-500',
      products: [
        { name: 'Atomic Habits - James Clear', price: '₹399', rating: 4.8 },
        { name: 'The Psychology of Money', price: '₹299', rating: 4.7 },
        { name: 'NCERT Class 12 Physics', price: '₹245', rating: 4.5 },
        { name: 'Harry Potter Box Set', price: '₹2,999', rating: 4.9 },
        { name: 'Kindle Paperwhite', price: '₹13,999', rating: 4.6 },
        { name: 'Marvel Movies Collection', price: '₹1,999', rating: 4.4 }
      ],
      priceRange: '₹99 - ₹15,000',
      popularBrands: ['Penguin', 'Harper Collins', 'Rupa Publications', 'Orient BlackSwan', 'McGraw Hill', 'Amazon Kindle'],
      totalProducts: '5,000+'
    },
    {
      id: 'automotive',
      name: 'Automotive',
      icon: TruckIcon,
      description: 'Premium car accessories, bike parts, and automotive essentials for vehicle care',
      gradient: 'from-gray-500 to-slate-500',
      products: [
        { name: 'Bosch Car Battery', price: '₹8,999', rating: 4.5 },
        { name: 'MRF Tyres 185/65 R15', price: '₹5,499', rating: 4.3 },
        { name: 'Garmin GPS Navigator', price: '₹12,999', rating: 4.6 },
        { name: '70mai Dash Cam', price: '₹4,999', rating: 4.4 },
        { name: 'Meguiar\'s Car Wax', price: '₹1,299', rating: 4.2 },
        { name: 'Michelin Wiper Blades', price: '₹899', rating: 4.1 }
      ],
      priceRange: '₹199 - ₹75,000',
      popularBrands: ['Bosch', 'Michelin', 'MRF', 'CEAT', 'JK Tyre', 'TVS', 'Garmin', '3M'],
      totalProducts: '4,200+'
    }
  ]

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      {/* Hero Section - Removed timeout animation */}
      <div className="pt-20 pb-16 bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card text-monitor-text relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-pulse-soft"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-monitor-accent/10 rounded-full blur-3xl animate-pulse-soft"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 bg-monitor-card/50 backdrop-blur-sm rounded-full text-primary-400 text-sm font-medium mb-8 border border-monitor-border">
              <SparklesIcon className="h-6 w-6 mr-2" />
              <span>Explore All Categories</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-monitor-text via-primary-400 to-monitor-accent bg-clip-text text-transparent">
              Find Products in Every Category
            </h1>
            <p className="text-xl text-monitor-muted max-w-3xl mx-auto leading-relaxed">
              Browse through our comprehensive collection of products across all major categories with AI-powered recommendations and Indian pricing
            </p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`group relative bg-monitor-card border border-monitor-border rounded-3xl p-8 hover:border-primary-500/50 transition-all duration-300 hover:shadow-monitor-glow hover:scale-105 cursor-pointer`}
              onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl`}></div>
              
              <div className="relative z-10">
                {/* Icon and Title */}
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-monitor-glow`}>
                    <category.icon className="h-9 w-9 text-white" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-2xl font-bold text-monitor-text group-hover:text-primary-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-monitor-muted text-sm flex items-center">
                      <TagIcon className="h-5 w-5 mr-1" />
                      {category.totalProducts} products
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-monitor-muted mb-6 leading-relaxed">
                  {category.description}
                </p>

                {/* Price Range */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-sm text-monitor-muted">Price Range</span>
                    <div className="font-semibold text-primary-400">{category.priceRange}</div>
                  </div>
                  <ArrowRightIcon className="h-6 w-6 text-monitor-muted group-hover:text-primary-400 transition-colors" />
                </div>

                {/* Expandable Content */}
                {selectedCategory === category.id && (
                  <div className="border-t border-monitor-border pt-6 mt-6 animate-slide-down">
                    <div className="space-y-6">
                      {/* Featured Products */}
                      <div>
                        <h4 className="font-semibold text-monitor-text mb-3 flex items-center">
                          <StarIcon className="h-6 w-6 mr-2 text-monitor-warning" />
                          Featured Products
                        </h4>
                        <div className="space-y-3">
                          {category.products.slice(0, 4).map((product, idx) => (
                            <div key={`product-${idx}`} className="flex items-center justify-between p-3 bg-monitor-bg/50 rounded-lg border border-monitor-border">
                              <div>
                                <div className="font-medium text-monitor-text text-sm">{product.name}</div>
                                <div className="flex items-center space-x-2 mt-1">
                                  <span className="text-primary-400 font-semibold">{product.price}</span>
                                  <div className="flex items-center">
                                    <StarIcon className="h-4 w-4 text-monitor-warning" />
                                    <span className="text-xs text-monitor-muted ml-1">{product.rating}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Top Brands */}
                      <div>
                        <h4 className="font-semibold text-monitor-text mb-3">Top Brands</h4>
                        <div className="flex flex-wrap gap-2">
                          {category.popularBrands.slice(0, 6).map((brand, idx) => (
                            <span key={`brand-${idx}`} className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full text-sm font-medium border border-primary-500/30">
                              {brand}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleNavigation('/categories')}
                      className="w-full mt-6 bg-primary-600 text-white py-3 rounded-xl hover:bg-primary-700 transition-colors font-semibold shadow-monitor-glow"
                    >
                      Explore {category.name}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-600 to-monitor-accent text-white py-16 border-t border-monitor-border">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Use our AI-powered search to find products across all categories with Indian pricing
          </p>
          <button 
            onClick={() => handleNavigation('/')}
            className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-2xl hover:bg-primary-50 transition-all duration-200 shadow-monitor-glow hover:scale-105"
          >
            Start AI Search
          </button>
        </div>
      </div>
    </div>
  )
}

export default CategoriesPage