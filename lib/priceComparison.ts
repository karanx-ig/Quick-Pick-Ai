// Price Comparison Service
// This service handles fetching prices from multiple e-commerce platforms

export interface PlatformPrice {
  platform: string
  logo: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  seller: string
  availability: 'In Stock' | 'Out of Stock' | 'Limited Stock'
  deliveryTime: string
  returnPolicy: string
  warranty: string
  url: string
  lastUpdated: string
}

export interface ProductComparison {
  id: string
  name: string
  brand: string
  model: string
  image: string
  category: string
  specifications: Record<string, string>
  platforms: PlatformPrice[]
  lowestPrice: number
  highestPrice: number
  averagePrice: number
  priceRange: string
}

// Platform configurations (core Indian e-commerce platforms)
const PLATFORMS = {
  AMAZON: {
    name: 'Amazon',
    logo: '🛒',
    baseUrl: 'https://www.amazon.in',
    searchUrl: 'https://www.amazon.in/s?k=',
  },
  FLIPKART: {
    name: 'Flipkart',
    logo: '🛍️',
    baseUrl: 'https://www.flipkart.com',
    searchUrl: 'https://www.flipkart.com/search?q=',
  },
  CROMA: {
    name: 'Croma',
    logo: '🏪',
    baseUrl: 'https://www.croma.com',
    searchUrl: 'https://www.croma.com/search?q=',
  },
  VIJAY_SALES: {
    name: 'Vijay Sales',
    logo: '🏬',
    baseUrl: 'https://www.vijaysales.com',
    searchUrl: 'https://www.vijaysales.com/search?q=',
  },
  RELIANCE_DIGITAL: {
    name: 'Reliance Digital',
    logo: '📱',
    baseUrl: 'https://www.reliancedigital.in',
    searchUrl: 'https://www.reliancedigital.in/search?q=',
  }
}

// Mock data for different product categories - Expanded Database
const MOCK_PRODUCTS: Record<string, ProductComparison> = {
  // iPhones
  'iphone 15 pro': {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    model: '128GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Smartphones',
    specifications: {
      'Display': '6.1" Super Retina XDR',
      'Processor': 'A17 Pro Chip',
      'Storage': '128GB',
      'Camera': '48MP Triple Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 134900,
        originalPrice: 139900,
        discount: 4,
        rating: 4.3,
        reviewCount: 2847,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.amazon.in/dp/B0CHX1W1XY',
        lastUpdated: '2 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 132999,
        originalPrice: 139900,
        discount: 5,
        rating: 4.4,
        reviewCount: 1923,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.flipkart.com/apple-iphone-15-pro',
        lastUpdated: '5 minutes ago'
      },
      {
        platform: 'Croma',
        logo: '🏪',
        price: 139900,
        originalPrice: 139900,
        discount: 0,
        rating: 4.2,
        reviewCount: 456,
        seller: 'Croma Retail',
        availability: 'Limited Stock',
        deliveryTime: '2-3 days',
        returnPolicy: '15 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.croma.com/apple-iphone-15-pro',
        lastUpdated: '10 minutes ago'
      }
    ],
    lowestPrice: 132999,
    highestPrice: 139900,
    averagePrice: 135933,
    priceRange: '₹6,901'
  },
  'iphone 15': {
    id: 'iphone-15',
    name: 'iPhone 15',
    brand: 'Apple',
    model: '128GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Smartphones',
    specifications: {
      'Display': '6.1" Super Retina XDR',
      'Processor': 'A16 Bionic Chip',
      'Storage': '128GB',
      'Camera': '48MP Dual Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 79900,
        originalPrice: 84900,
        discount: 6,
        rating: 4.2,
        reviewCount: 3421,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.amazon.in/dp/B0CHX1W1XY',
        lastUpdated: '3 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 78999,
        originalPrice: 84900,
        discount: 7,
        rating: 4.3,
        reviewCount: 2876,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.flipkart.com/apple-iphone-15',
        lastUpdated: '1 minute ago'
      }
    ],
    lowestPrice: 78999,
    highestPrice: 79900,
    averagePrice: 79450,
    priceRange: '₹901'
  },
  'iphone 14': {
    id: 'iphone-14',
    name: 'iPhone 14',
    brand: 'Apple',
    model: '128GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Smartphones',
    specifications: {
      'Display': '6.1" Super Retina XDR',
      'Processor': 'A15 Bionic Chip',
      'Storage': '128GB',
      'Camera': '12MP Dual Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 69900,
        originalPrice: 79900,
        discount: 13,
        rating: 4.1,
        reviewCount: 4532,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.amazon.in/dp/B0BDJ3QPZR',
        lastUpdated: '4 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 68999,
        originalPrice: 79900,
        discount: 14,
        rating: 4.2,
        reviewCount: 3987,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.flipkart.com/apple-iphone-14',
        lastUpdated: '2 minutes ago'
      }
    ],
    lowestPrice: 68999,
    highestPrice: 69900,
    averagePrice: 69450,
    priceRange: '₹901'
  },
  'iphone 13': {
    id: 'iphone-13',
    name: 'iPhone 13',
    brand: 'Apple',
    model: '128GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Smartphones',
    specifications: {
      'Display': '6.1" Super Retina XDR',
      'Processor': 'A15 Bionic Chip',
      'Storage': '128GB',
      'Camera': '12MP Dual Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 59900,
        originalPrice: 69900,
        discount: 14,
        rating: 4.0,
        reviewCount: 5621,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.amazon.in/dp/B09G9FPHY6',
        lastUpdated: '5 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 58999,
        originalPrice: 69900,
        discount: 16,
        rating: 4.1,
        reviewCount: 4876,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.flipkart.com/apple-iphone-13',
        lastUpdated: '3 minutes ago'
      },
      {
        platform: 'Croma',
        logo: '🏪',
        price: 61900,
        originalPrice: 69900,
        discount: 11,
        rating: 3.9,
        reviewCount: 1234,
        seller: 'Croma Retail',
        availability: 'In Stock',
        deliveryTime: '2-3 days',
        returnPolicy: '15 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.croma.com/apple-iphone-13',
        lastUpdated: '8 minutes ago'
      }
    ],
    lowestPrice: 58999,
    highestPrice: 61900,
    averagePrice: 60266,
    priceRange: '₹2,901'
  },
  // Samsung Galaxy Series
  'samsung galaxy s24': {
    id: 'samsung-galaxy-s24',
    name: 'Galaxy S24',
    brand: 'Samsung',
    model: '256GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Smartphones',
    specifications: {
      'Display': '6.2" Dynamic AMOLED 2X',
      'Processor': 'Exynos 2400',
      'Storage': '256GB',
      'Camera': '50MP Triple Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 79999,
        originalPrice: 84999,
        discount: 6,
        rating: 4.2,
        reviewCount: 1456,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year Samsung Warranty',
        url: 'https://www.amazon.in/dp/B0CMDRCZBX',
        lastUpdated: '3 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 78999,
        originalPrice: 84999,
        discount: 7,
        rating: 4.3,
        reviewCount: 2134,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Samsung Warranty',
        url: 'https://www.flipkart.com/samsung-galaxy-s24',
        lastUpdated: '1 minute ago'
      }
    ],
    lowestPrice: 78999,
    highestPrice: 79999,
    averagePrice: 79499,
    priceRange: '₹1,000'
  },
  'samsung galaxy s23': {
    id: 'samsung-galaxy-s23',
    name: 'Galaxy S23',
    brand: 'Samsung',
    model: '256GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Smartphones',
    specifications: {
      'Display': '6.1" Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 2',
      'Storage': '256GB',
      'Camera': '50MP Triple Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 64999,
        originalPrice: 74999,
        discount: 13,
        rating: 4.1,
        reviewCount: 2876,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year Samsung Warranty',
        url: 'https://www.amazon.in/dp/B0BYX7RQMB',
        lastUpdated: '6 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 63999,
        originalPrice: 74999,
        discount: 15,
        rating: 4.2,
        reviewCount: 3421,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Samsung Warranty',
        url: 'https://www.flipkart.com/samsung-galaxy-s23',
        lastUpdated: '4 minutes ago'
      }
    ],
    lowestPrice: 63999,
    highestPrice: 64999,
    averagePrice: 64499,
    priceRange: '₹1,000'
  },
  // MacBooks
  'macbook air m3': {
    id: 'macbook-air-m3',
    name: 'MacBook Air M3',
    brand: 'Apple',
    model: '13-inch, 256GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Laptops',
    specifications: {
      'Display': '13.6" Liquid Retina',
      'Processor': 'Apple M3 Chip',
      'Storage': '256GB SSD',
      'Memory': '8GB Unified Memory'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 114900,
        originalPrice: 119900,
        discount: 4,
        rating: 4.5,
        reviewCount: 892,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: '2-3 days',
        returnPolicy: '10 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.amazon.in/dp/B0CX23V2ZK',
        lastUpdated: '4 minutes ago'
      },
      {
        platform: 'Croma',
        logo: '🏪',
        price: 119900,
        originalPrice: 119900,
        discount: 0,
        rating: 4.3,
        reviewCount: 234,
        seller: 'Croma Retail',
        availability: 'In Stock',
        deliveryTime: '3-4 days',
        returnPolicy: '15 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.croma.com/apple-macbook-air-m3',
        lastUpdated: '12 minutes ago'
      }
    ],
    lowestPrice: 114900,
    highestPrice: 119900,
    averagePrice: 117400,
    priceRange: '₹5,000'
  },
  'macbook air m2': {
    id: 'macbook-air-m2',
    name: 'MacBook Air M2',
    brand: 'Apple',
    model: '13-inch, 256GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Laptops',
    specifications: {
      'Display': '13.6" Liquid Retina',
      'Processor': 'Apple M2 Chip',
      'Storage': '256GB SSD',
      'Memory': '8GB Unified Memory'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 99900,
        originalPrice: 114900,
        discount: 13,
        rating: 4.4,
        reviewCount: 1567,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: '2-3 days',
        returnPolicy: '10 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.amazon.in/dp/B0B3C2R8MP',
        lastUpdated: '7 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 98999,
        originalPrice: 114900,
        discount: 14,
        rating: 4.3,
        reviewCount: 1234,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.flipkart.com/apple-macbook-air-m2',
        lastUpdated: '5 minutes ago'
      }
    ],
    lowestPrice: 98999,
    highestPrice: 99900,
    averagePrice: 99450,
    priceRange: '₹901'
  },
  // OnePlus
  'oneplus 12': {
    id: 'oneplus-12',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    model: '256GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Smartphones',
    specifications: {
      'Display': '6.82" LTPO AMOLED',
      'Processor': 'Snapdragon 8 Gen 3',
      'Storage': '256GB',
      'Camera': '50MP Triple Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 64999,
        originalPrice: 69999,
        discount: 7,
        rating: 4.3,
        reviewCount: 1876,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year OnePlus Warranty',
        url: 'https://www.amazon.in/dp/B0CQR8JQK5',
        lastUpdated: '2 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 63999,
        originalPrice: 69999,
        discount: 9,
        rating: 4.4,
        reviewCount: 2341,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year OnePlus Warranty',
        url: 'https://www.flipkart.com/oneplus-12',
        lastUpdated: '1 minute ago'
      }
    ],
    lowestPrice: 63999,
    highestPrice: 64999,
    averagePrice: 64499,
    priceRange: '₹1,000'
  },
  // iPad
  'ipad pro': {
    id: 'ipad-pro',
    name: 'iPad Pro',
    brand: 'Apple',
    model: '11-inch, 128GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Tablets',
    specifications: {
      'Display': '11" Liquid Retina',
      'Processor': 'Apple M4 Chip',
      'Storage': '128GB',
      'Camera': '12MP Wide Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 99900,
        originalPrice: 104900,
        discount: 5,
        rating: 4.5,
        reviewCount: 1234,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: '2-3 days',
        returnPolicy: '10 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.amazon.in/dp/B0D3J7FC1P',
        lastUpdated: '3 minutes ago'
      },
      {
        platform: 'Croma',
        logo: '🏪',
        price: 104900,
        originalPrice: 104900,
        discount: 0,
        rating: 4.3,
        reviewCount: 567,
        seller: 'Croma Retail',
        availability: 'In Stock',
        deliveryTime: '3-4 days',
        returnPolicy: '15 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.croma.com/apple-ipad-pro',
        lastUpdated: '9 minutes ago'
      }
    ],
    lowestPrice: 99900,
    highestPrice: 104900,
    averagePrice: 102400,
    priceRange: '₹5,000'
  },
  // Xiaomi/Redmi
  'xiaomi 14': {
    id: 'xiaomi-14',
    name: 'Xiaomi 14',
    brand: 'Xiaomi',
    model: '256GB',
    image: 'https://via.placeholder.com/300x300',
    category: 'Smartphones',
    specifications: {
      'Display': '6.36" LTPO OLED',
      'Processor': 'Snapdragon 8 Gen 3',
      'Storage': '256GB',
      'Camera': '50MP Triple Camera'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 54999,
        originalPrice: 59999,
        discount: 8,
        rating: 4.2,
        reviewCount: 1567,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year Xiaomi Warranty',
        url: 'https://www.amazon.in/dp/B0CQR8JQK5',
        lastUpdated: '4 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 53999,
        originalPrice: 59999,
        discount: 10,
        rating: 4.3,
        reviewCount: 2134,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Xiaomi Warranty',
        url: 'https://www.flipkart.com/xiaomi-14',
        lastUpdated: '2 minutes ago'
      }
    ],
    lowestPrice: 53999,
    highestPrice: 54999,
    averagePrice: 54499,
    priceRange: '₹1,000'
  },
  // AirPods
  'airpods pro': {
    id: 'airpods-pro',
    name: 'AirPods Pro',
    brand: 'Apple',
    model: '2nd Generation',
    image: 'https://via.placeholder.com/300x300',
    category: 'Audio',
    specifications: {
      'Type': 'True Wireless Earbuds',
      'Noise Cancellation': 'Active Noise Cancellation',
      'Battery': 'Up to 6 hours',
      'Charging Case': 'MagSafe Compatible'
    },
    platforms: [
      {
        platform: 'Amazon',
        logo: '🛒',
        price: 24900,
        originalPrice: 26900,
        discount: 7,
        rating: 4.4,
        reviewCount: 3421,
        seller: 'Amazon.in',
        availability: 'In Stock',
        deliveryTime: 'Tomorrow',
        returnPolicy: '10 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.amazon.in/dp/B0BDHB9Y8H',
        lastUpdated: '3 minutes ago'
      },
      {
        platform: 'Flipkart',
        logo: '🛍️',
        price: 24499,
        originalPrice: 26900,
        discount: 9,
        rating: 4.3,
        reviewCount: 2876,
        seller: 'Flipkart',
        availability: 'In Stock',
        deliveryTime: 'Today',
        returnPolicy: '7 days',
        warranty: '1 Year Apple Warranty',
        url: 'https://www.flipkart.com/apple-airpods-pro',
        lastUpdated: '1 minute ago'
      }
    ],
    lowestPrice: 24499,
    highestPrice: 24900,
    averagePrice: 24700,
    priceRange: '₹401'
  }
}

// Enhanced search function with flexible matching and fallback generation
export async function searchProductPrices(query: string): Promise<ProductComparison | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Normalize query for matching
  const normalizedQuery = query.toLowerCase().trim()
  
  // Create search terms from the query
  const searchTerms = normalizedQuery.split(/\s+/)
  
  // Find matching product with flexible matching
  let bestMatch: { key: string; product: ProductComparison; score: number } | null = null
  
  for (const [key, product] of Object.entries(MOCK_PRODUCTS)) {
    let score = 0
    
    // Direct key match (highest priority)
    if (key === normalizedQuery) {
      score = 100
    }
    // Partial key match
    else if (key.includes(normalizedQuery) || normalizedQuery.includes(key)) {
      score = 80
    }
    // Brand + model matching
    else {
      const productTerms = [
        product.brand.toLowerCase(),
        product.name.toLowerCase(),
        product.model.toLowerCase(),
        key
      ].join(' ').split(/\s+/)
      
      // Count matching terms
      const matchingTerms = searchTerms.filter(term => 
        productTerms.some(productTerm => 
          productTerm.includes(term) || term.includes(productTerm)
        )
      )
      
      if (matchingTerms.length > 0) {
        score = (matchingTerms.length / searchTerms.length) * 60
        
        // Bonus for brand match
        if (searchTerms.some(term => product.brand.toLowerCase().includes(term))) {
          score += 20
        }
        
        // Bonus for exact model number match
        if (searchTerms.some(term => product.name.toLowerCase().includes(term))) {
          score += 15
        }
      }
    }
    
    // Update best match if this is better
    if (score > 30 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { key, product, score }
    }
  }
  
  // If no match found, generate a generic product based on the search query
  if (!bestMatch) {
    const generatedProduct = generateGenericProduct(query)
    if (generatedProduct) {
      return generatedProduct
    }
    return null
  }
  
  // Add some randomization to prices to simulate real-time updates
  const updatedProduct = {
    ...bestMatch.product,
    platforms: bestMatch.product.platforms.map(platform => ({
      ...platform,
      price: platform.price + Math.floor(Math.random() * 2000) - 1000, // ±₹1000 variation
      lastUpdated: getRandomUpdateTime()
    }))
  }
  
  // Recalculate price statistics
  const prices = updatedProduct.platforms.map(p => p.price)
  updatedProduct.lowestPrice = Math.min(...prices)
  updatedProduct.highestPrice = Math.max(...prices)
  updatedProduct.averagePrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
  updatedProduct.priceRange = `₹${(updatedProduct.highestPrice - updatedProduct.lowestPrice).toLocaleString()}`
  
  return updatedProduct
}

// Function to generate a generic product for unknown searches
function generateGenericProduct(query: string): ProductComparison | null {
  const normalizedQuery = query.toLowerCase().trim()
  
  // Determine product category and generate appropriate data
  let category = 'Electronics'
  let brand = 'Generic'
  let basePrice = 25000
  
  // Detect brand
  if (normalizedQuery.includes('apple') || normalizedQuery.includes('iphone') || normalizedQuery.includes('ipad') || normalizedQuery.includes('macbook')) {
    brand = 'Apple'
    basePrice = 50000
    category = normalizedQuery.includes('macbook') ? 'Laptops' : 'Smartphones'
  } else if (normalizedQuery.includes('samsung') || normalizedQuery.includes('galaxy')) {
    brand = 'Samsung'
    basePrice = 35000
    category = 'Smartphones'
  } else if (normalizedQuery.includes('oneplus')) {
    brand = 'OnePlus'
    basePrice = 30000
    category = 'Smartphones'
  } else if (normalizedQuery.includes('xiaomi') || normalizedQuery.includes('redmi')) {
    brand = 'Xiaomi'
    basePrice = 20000
    category = 'Smartphones'
  } else if (normalizedQuery.includes('dell') || normalizedQuery.includes('hp') || normalizedQuery.includes('lenovo')) {
    brand = normalizedQuery.includes('dell') ? 'Dell' : normalizedQuery.includes('hp') ? 'HP' : 'Lenovo'
    basePrice = 45000
    category = 'Laptops'
  }
  
  // Generate platforms with realistic price variations
  const platforms: PlatformPrice[] = [
    {
      platform: 'Amazon',
      logo: '🛒',
      price: basePrice + Math.floor(Math.random() * 5000) - 2500,
      originalPrice: basePrice + 5000,
      discount: Math.floor(Math.random() * 15) + 5,
      rating: 3.8 + Math.random() * 0.7,
      reviewCount: Math.floor(Math.random() * 3000) + 500,
      seller: 'Amazon.in',
      availability: 'In Stock',
      deliveryTime: 'Tomorrow',
      returnPolicy: '10 days',
      warranty: '1 Year Warranty',
      url: '#',
      lastUpdated: getRandomUpdateTime()
    },
    {
      platform: 'Flipkart',
      logo: '🛍️',
      price: basePrice + Math.floor(Math.random() * 5000) - 2500,
      originalPrice: basePrice + 5000,
      discount: Math.floor(Math.random() * 15) + 5,
      rating: 3.9 + Math.random() * 0.6,
      reviewCount: Math.floor(Math.random() * 2500) + 400,
      seller: 'Flipkart',
      availability: 'In Stock',
      deliveryTime: 'Today',
      returnPolicy: '7 days',
      warranty: '1 Year Warranty',
      url: '#',
      lastUpdated: getRandomUpdateTime()
    },
    {
      platform: 'Croma',
      logo: '🏪',
      price: basePrice + Math.floor(Math.random() * 5000) - 2500,
      originalPrice: basePrice + 5000,
      discount: Math.floor(Math.random() * 10) + 2,
      rating: 3.7 + Math.random() * 0.6,
      reviewCount: Math.floor(Math.random() * 1000) + 200,
      seller: 'Croma Retail',
      availability: Math.random() > 0.3 ? 'In Stock' : 'Limited Stock',
      deliveryTime: '2-3 days',
      returnPolicy: '15 days',
      warranty: '1 Year Warranty',
      url: '#',
      lastUpdated: getRandomUpdateTime()
    }
  ]
  
  // Calculate price statistics
  const prices = platforms.map(p => p.price)
  const lowestPrice = Math.min(...prices)
  const highestPrice = Math.max(...prices)
  const averagePrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
  
  return {
    id: `generated-${Date.now()}`,
    name: query.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    brand,
    model: 'Standard Model',
    image: 'https://via.placeholder.com/300x300',
    category,
    specifications: {
      'Brand': brand,
      'Model': 'Standard Model',
      'Category': category,
      'Availability': 'In Stock'
    },
    platforms,
    lowestPrice,
    highestPrice,
    averagePrice,
    priceRange: `₹${(highestPrice - lowestPrice).toLocaleString()}`
  }
}

// Helper function to generate random update times
function getRandomUpdateTime(): string {
  const times = ['1 minute ago', '2 minutes ago', '5 minutes ago', '8 minutes ago', '12 minutes ago', '15 minutes ago']
  return times[Math.floor(Math.random() * times.length)]
}

// Function to get popular search suggestions (expanded)
export function getPopularSearches(): string[] {
  return [
    'iPhone 15 Pro',
    'iPhone 13',
    'Samsung Galaxy S24',
    'MacBook Air M3',
    'OnePlus 12',
    'iPad Pro',
    'iPhone 14',
    'Xiaomi 14',
    'AirPods Pro',
    'Samsung Galaxy S23'
  ]
}

// Function to get platform-specific search URLs
export function getPlatformSearchUrl(platform: string, query: string): string {
  const encodedQuery = encodeURIComponent(query)
  
  switch (platform.toLowerCase()) {
    case 'amazon':
      return `${PLATFORMS.AMAZON.searchUrl}${encodedQuery}`
    case 'flipkart':
      return `${PLATFORMS.FLIPKART.searchUrl}${encodedQuery}`
    case 'croma':
      return `${PLATFORMS.CROMA.searchUrl}${encodedQuery}`
    case 'vijay sales':
      return `${PLATFORMS.VIJAY_SALES.searchUrl}${encodedQuery}`
    case 'reliance digital':
      return `${PLATFORMS.RELIANCE_DIGITAL.searchUrl}${encodedQuery}`
    default:
      return '#'
  }
}

// Function to track price history (simplified mock)
export interface PriceHistory {
  date: string
  price: number
  platform: string
}

export async function getPriceHistory(productId: string): Promise<PriceHistory[]> {
  // Simplified mock - in real app, this would fetch from database
  return []
}

// Function to set price alerts (simplified mock)
export async function setPriceAlert(productId: string, targetPrice: number, email: string): Promise<boolean> {
  // Simplified mock - in real app, this would save to database
  console.log(`Price alert requested for ${productId} at ₹${targetPrice}`)
  return true
}