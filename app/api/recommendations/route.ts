import { NextRequest, NextResponse } from 'next/server'

// Enhanced Product database simulation with comprehensive Indian market data
const productDatabase = {
  electronics: [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      brand: 'Apple',
      price: 134900,
      originalPrice: 139900,
      discount: 4,
      rating: 4.8,
      reviewCount: 2847,
      category: 'electronics',
      subcategory: 'smartphone',
      features: ['Wireless', 'Fast Charging', 'Water Resistant', 'High Resolution', 'Premium Build'],
      specifications: {
        display: '6.1" Super Retina XDR',
        processor: 'A17 Pro',
        storage: '128GB',
        camera: '48MP Triple',
        battery: '3274mAh',
        os: 'iOS 17',
        weight: '187g',
        colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium']
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.85,
        neutral: 0.10,
        negative: 0.05,
        sentiment: 0.90,
        pros: ['Exceptional camera quality', 'Premium titanium build', 'Lightning-fast performance', 'Excellent display'],
        cons: ['Very expensive', 'Limited storage options', 'No charger in box', 'Battery life could be better']
      },
      usage: ['Photography', 'Gaming', 'Work/Study', 'Entertainment'],
      availability: true,
      seller: 'Apple Store India',
      warranty: '1 Year',
      deliveryTime: '2-3 days',
      emi: 'Starting ₹5,621/month',
      tags: ['Premium', 'Latest', 'Flagship']
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24',
      brand: 'Samsung',
      price: 79999,
      originalPrice: 84999,
      discount: 6,
      rating: 4.6,
      reviewCount: 1923,
      category: 'electronics',
      subcategory: 'smartphone',
      features: ['Wireless', 'Fast Charging', 'Water Resistant', 'High Resolution', 'AI Features'],
      specifications: {
        display: '6.2" Dynamic AMOLED 2X',
        processor: 'Snapdragon 8 Gen 3',
        storage: '256GB',
        camera: '50MP Triple',
        battery: '4000mAh',
        os: 'Android 14',
        weight: '167g',
        colors: ['Onyx Black', 'Marble Gray', 'Cobalt Violet', 'Amber Yellow']
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.78,
        neutral: 0.15,
        negative: 0.07,
        sentiment: 0.85,
        pros: ['Great value for money', 'Versatile camera system', 'Beautiful display', 'Good battery life'],
        cons: ['Software can be bloated', 'Plastic back feels cheap', 'Slower charging than competitors']
      },
      usage: ['Photography', 'Gaming', 'Entertainment', 'Everyday Use'],
      availability: true,
      seller: 'Samsung India',
      warranty: '1 Year',
      deliveryTime: '1-2 days',
      emi: 'Starting ₹3,333/month',
      tags: ['AI Features', 'Value for Money', 'Popular']
    },
    {
      id: 3,
      name: 'OnePlus 12',
      brand: 'OnePlus',
      price: 64999,
      originalPrice: 69999,
      discount: 7,
      rating: 4.5,
      reviewCount: 1456,
      category: 'electronics',
      subcategory: 'smartphone',
      features: ['Fast Charging', 'High Resolution', 'Gaming Optimized', 'Premium Build'],
      specifications: {
        display: '6.82" LTPO AMOLED',
        processor: 'Snapdragon 8 Gen 3',
        storage: '256GB',
        camera: '50MP Triple',
        battery: '5400mAh',
        os: 'OxygenOS 14',
        weight: '220g',
        colors: ['Silky Black', 'Flowy Emerald', 'Pale Green']
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.82,
        neutral: 0.12,
        negative: 0.06,
        sentiment: 0.88,
        pros: ['Excellent performance', 'Super fast charging', 'Clean software', 'Great display'],
        cons: ['Camera could be better', 'No wireless charging', 'Limited availability']
      },
      usage: ['Gaming', 'Performance', 'Entertainment', 'Everyday Use'],
      availability: true,
      seller: 'OnePlus Store',
      warranty: '1 Year',
      deliveryTime: '3-4 days',
      emi: 'Starting ₹2,708/month',
      tags: ['Gaming', 'Fast Charging', 'Performance']
    },
    {
      id: 4,
      name: 'Xiaomi 14',
      brand: 'Xiaomi',
      price: 69999,
      originalPrice: 74999,
      discount: 7,
      rating: 4.4,
      reviewCount: 2156,
      category: 'electronics',
      subcategory: 'smartphone',
      features: ['Fast Charging', 'High Resolution', 'AI Photography', 'Premium Build'],
      specifications: {
        display: '6.36" AMOLED',
        processor: 'Snapdragon 8 Gen 3',
        storage: '256GB',
        camera: '50MP Leica Triple',
        battery: '4610mAh',
        os: 'MIUI 15',
        weight: '193g',
        colors: ['Black', 'White', 'Green', 'Pink']
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.79,
        neutral: 0.14,
        negative: 0.07,
        sentiment: 0.86,
        pros: ['Excellent camera with Leica', 'Premium design', 'Good performance', 'Competitive pricing'],
        cons: ['MIUI can be heavy', 'Average battery life', 'Limited service centers']
      },
      usage: ['Photography', 'Entertainment', 'Everyday Use', 'Social Media'],
      availability: true,
      seller: 'Mi Store India',
      warranty: '1 Year',
      deliveryTime: '2-3 days',
      emi: 'Starting ₹2,917/month',
      tags: ['Leica Camera', 'Premium Design', 'Value']
    },
    {
      id: 5,
      name: 'MacBook Air M3',
      brand: 'Apple',
      price: 114900,
      originalPrice: 114900,
      discount: 0,
      rating: 4.9,
      reviewCount: 892,
      category: 'electronics',
      subcategory: 'laptop',
      features: ['Lightweight', 'Long Battery Life', 'High Resolution', 'Premium Build', 'Silent Operation'],
      specifications: {
        display: '13.6" Liquid Retina',
        processor: 'Apple M3',
        storage: '256GB SSD',
        memory: '8GB',
        battery: '18 hours',
        weight: '1.24kg',
        colors: ['Midnight', 'Starlight', 'Silver', 'Space Gray']
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.92,
        neutral: 0.06,
        negative: 0.02,
        sentiment: 0.95,
        pros: ['Incredible performance', 'Amazing battery life', 'Silent operation', 'Beautiful display'],
        cons: ['Limited ports', 'Expensive storage upgrades', 'No touchscreen']
      },
      usage: ['Work/Study', 'Creative Work', 'Programming', 'Everyday Use'],
      availability: true,
      seller: 'Apple Store India',
      warranty: '1 Year',
      deliveryTime: '3-5 days',
      emi: 'Starting ₹4,788/month',
      tags: ['Premium', 'Performance', 'Battery Life']
    },
    {
      id: 6,
      name: 'Dell XPS 13',
      brand: 'Dell',
      price: 89990,
      originalPrice: 94990,
      discount: 5,
      rating: 4.5,
      reviewCount: 756,
      category: 'electronics',
      subcategory: 'laptop',
      features: ['Lightweight', 'High Resolution', 'Premium Build', 'Fast Performance'],
      specifications: {
        display: '13.4" InfinityEdge',
        processor: 'Intel Core i7',
        storage: '512GB SSD',
        memory: '16GB',
        battery: '12 hours',
        weight: '1.27kg',
        colors: ['Platinum Silver', 'Frost White']
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.80,
        neutral: 0.15,
        negative: 0.05,
        sentiment: 0.87,
        pros: ['Excellent build quality', 'Great display', 'Good performance', 'Compact design'],
        cons: ['Limited ports', 'Average battery life', 'Can get warm under load']
      },
      usage: ['Work/Study', 'Programming', 'Business', 'Everyday Use'],
      availability: true,
      seller: 'Dell India',
      warranty: '1 Year',
      deliveryTime: '5-7 days',
      emi: 'Starting ₹3,749/month',
      tags: ['Business', 'Compact', 'Professional']
    }
  ],
  home: [
    {
      id: 7,
      name: 'LG 260L Refrigerator',
      brand: 'LG',
      price: 28990,
      originalPrice: 32990,
      discount: 12,
      rating: 4.4,
      reviewCount: 1234,
      category: 'home',
      subcategory: 'refrigerator',
      features: ['Energy Efficient', 'Smart Features', 'Large Capacity', 'Durable'],
      specifications: {
        capacity: '260 Liters',
        type: 'Double Door',
        energyRating: '3 Star',
        compressor: 'Inverter Linear',
        warranty: '10 Years on Compressor',
        dimensions: '555 x 672 x 1630 mm'
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.82,
        neutral: 0.12,
        negative: 0.06,
        sentiment: 0.88,
        pros: ['Good cooling performance', 'Energy efficient', 'Spacious compartments', 'Reliable brand'],
        cons: ['Noisy operation sometimes', 'Limited smart features', 'Plastic shelves']
      },
      usage: ['Family Use', 'Daily Cooking', 'Food Storage'],
      availability: true,
      seller: 'LG India',
      warranty: '1 Year + 10 Years Compressor',
      deliveryTime: '3-5 days',
      emi: 'Starting ₹1,208/month',
      tags: ['Energy Efficient', 'Family Size', 'Reliable']
    },
    {
      id: 8,
      name: 'Samsung 7kg Washing Machine',
      brand: 'Samsung',
      price: 24990,
      originalPrice: 27990,
      discount: 11,
      rating: 4.3,
      reviewCount: 987,
      category: 'home',
      subcategory: 'washing_machine',
      features: ['Energy Efficient', 'Multiple Wash Programs', 'Digital Display', 'Durable'],
      specifications: {
        capacity: '7 kg',
        type: 'Fully Automatic Top Load',
        energyRating: '5 Star',
        motor: 'Digital Inverter',
        warranty: '2 Years',
        dimensions: '540 x 850 x 950 mm'
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.78,
        neutral: 0.16,
        negative: 0.06,
        sentiment: 0.86,
        pros: ['Good wash quality', 'Energy efficient', 'Multiple programs', 'Easy to use'],
        cons: ['Can be noisy during spin', 'Plastic body', 'Limited warranty']
      },
      usage: ['Family Use', 'Daily Washing', 'Heavy Duty'],
      availability: true,
      seller: 'Samsung India',
      warranty: '2 Years',
      deliveryTime: '2-4 days',
      emi: 'Starting ₹1,041/month',
      tags: ['Energy Efficient', 'Family Size', 'Top Load']
    }
  ],
  fashion: [
    {
      id: 9,
      name: 'Nike Air Force 1',
      brand: 'Nike',
      price: 7495,
      originalPrice: 7995,
      discount: 6,
      rating: 4.7,
      reviewCount: 3456,
      category: 'fashion',
      subcategory: 'shoes',
      features: ['Comfortable', 'Durable', 'Stylish', 'Versatile'],
      specifications: {
        material: 'Leather Upper',
        sole: 'Rubber',
        closure: 'Lace-up',
        sizes: '6-12 UK',
        colors: ['White', 'Black', 'Red', 'Blue'],
        origin: 'Vietnam'
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.87,
        neutral: 0.10,
        negative: 0.03,
        sentiment: 0.92,
        pros: ['Classic design', 'Very comfortable', 'Durable construction', 'Goes with everything'],
        cons: ['Can be expensive', 'Takes time to break in', 'Limited breathability']
      },
      usage: ['Casual', 'Sports', 'Daily Wear', 'Fashion'],
      availability: true,
      seller: 'Nike India',
      warranty: '6 Months',
      deliveryTime: '2-3 days',
      emi: 'Starting ₹312/month',
      tags: ['Classic', 'Comfortable', 'Iconic']
    },
    {
      id: 10,
      name: "Levi's 511 Slim Jeans",
      brand: "Levi's",
      price: 3999,
      originalPrice: 4999,
      discount: 20,
      rating: 4.5,
      reviewCount: 2134,
      category: 'fashion',
      subcategory: 'clothing',
      features: ['Comfortable', 'Durable', 'Stylish', 'Slim Fit'],
      specifications: {
        material: '99% Cotton, 1% Elastane',
        fit: 'Slim',
        rise: 'Mid Rise',
        sizes: '28-38 Waist',
        colors: ['Dark Blue', 'Light Blue', 'Black', 'Gray'],
        origin: 'India'
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.83,
        neutral: 0.12,
        negative: 0.05,
        sentiment: 0.89,
        pros: ['Perfect fit', 'Good quality denim', 'Classic style', 'Comfortable'],
        cons: ['Can fade after washing', 'Slightly expensive', 'Limited stretch']
      },
      usage: ['Casual', 'Work', 'Daily Wear', 'Fashion'],
      availability: true,
      seller: "Levi's India",
      warranty: '30 Days Return',
      deliveryTime: '2-4 days',
      emi: 'Starting ₹167/month',
      tags: ['Classic', 'Slim Fit', 'Premium']
    }
  ],
  sports: [
    {
      id: 11,
      name: 'Decathlon Treadmill',
      brand: 'Decathlon',
      price: 45999,
      originalPrice: 49999,
      discount: 8,
      rating: 4.3,
      reviewCount: 567,
      category: 'sports',
      subcategory: 'fitness_equipment',
      features: ['Foldable', 'Digital Display', 'Multiple Programs', 'Safety Features'],
      specifications: {
        motorPower: '2.5 HP',
        speedRange: '1-16 km/h',
        incline: '0-15%',
        runningArea: '125 x 42 cm',
        maxWeight: '120 kg',
        programs: '12 Pre-set Programs'
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.79,
        neutral: 0.15,
        negative: 0.06,
        sentiment: 0.86,
        pros: ['Good value for money', 'Sturdy build', 'Easy to fold', 'Multiple programs'],
        cons: ['Can be noisy', 'Assembly required', 'Limited warranty']
      },
      usage: ['Home Fitness', 'Cardio', 'Weight Loss', 'Training'],
      availability: true,
      seller: 'Decathlon India',
      warranty: '2 Years',
      deliveryTime: '5-7 days',
      emi: 'Starting ₹1,917/month',
      tags: ['Home Gym', 'Cardio', 'Foldable']
    }
  ],
  books: [
    {
      id: 12,
      name: 'Atomic Habits - James Clear',
      brand: 'Random House',
      price: 399,
      originalPrice: 599,
      discount: 33,
      rating: 4.8,
      reviewCount: 8934,
      category: 'books',
      subcategory: 'self_help',
      features: ['Bestseller', 'Life Changing', 'Practical', 'Easy to Read'],
      specifications: {
        pages: '320',
        language: 'English',
        publisher: 'Random House India',
        isbn: '9781847941831',
        format: 'Paperback',
        dimensions: '12.9 x 19.8 cm'
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.94,
        neutral: 0.05,
        negative: 0.01,
        sentiment: 0.96,
        pros: ['Life-changing insights', 'Practical advice', 'Easy to understand', 'Well researched'],
        cons: ['Some concepts repetitive', 'Could be shorter', 'Not entirely new ideas']
      },
      usage: ['Self Improvement', 'Personal Development', 'Productivity', 'Motivation'],
      availability: true,
      seller: 'Amazon India',
      warranty: '10 Days Return',
      deliveryTime: '1-2 days',
      emi: 'Not applicable',
      tags: ['Bestseller', 'Self Help', 'Habits']
    }
  ],
  automotive: [
    {
      id: 13,
      name: 'Bosch Car Battery',
      brand: 'Bosch',
      price: 8999,
      originalPrice: 9999,
      discount: 10,
      rating: 4.5,
      reviewCount: 1234,
      category: 'automotive',
      subcategory: 'battery',
      features: ['Long Lasting', 'Maintenance Free', 'High Performance', 'Reliable'],
      specifications: {
        voltage: '12V',
        capacity: '65Ah',
        type: 'Maintenance Free',
        warranty: '42 Months',
        dimensions: '242 x 175 x 190 mm',
        weight: '16.5 kg'
      },
      image: 'https://via.placeholder.com/300x200',
      reviews: {
        positive: 0.85,
        neutral: 0.12,
        negative: 0.03,
        sentiment: 0.91,
        pros: ['Long lasting', 'Reliable performance', 'Good warranty', 'Maintenance free'],
        cons: ['Expensive', 'Heavy weight', 'Limited availability']
      },
      usage: ['Car Maintenance', 'Replacement', 'Upgrade'],
      availability: true,
      seller: 'Bosch India',
      warranty: '42 Months',
      deliveryTime: '3-5 days',
      emi: 'Starting ₹375/month',
      tags: ['Reliable', 'Long Lasting', 'Premium']
    }
  ]
}

// AI Scoring Algorithm
function calculateAIScore(product: any, preferences: any) {
  let score = 0
  let explanation = ''
  
  // Price matching (30% weight)
  const priceScore = calculatePriceScore(product.price, preferences.budget)
  score += priceScore * 0.30
  
  // Feature matching (30% weight)
  const featureScore = calculateFeatureScore(product.features, preferences.features)
  score += featureScore * 0.30
  
  // Rating score (25% weight)
  const ratingScore = (product.rating / 5) * 100
  score += ratingScore * 0.25
  
  // Review sentiment (15% weight)
  const sentimentScore = product.reviews.sentiment * 100
  score += sentimentScore * 0.15
  
  // Generate explanation
  explanation = generateExplanation(product, preferences, {
    priceScore,
    featureScore,
    ratingScore,
    sentimentScore
  })
  
  return {
    score: Math.round(score),
    explanation,
    breakdown: {
      price: Math.round(priceScore),
      features: Math.round(featureScore),
      rating: Math.round(ratingScore),
      sentiment: Math.round(sentimentScore)
    }
  }
}

function calculatePriceScore(price: number, budget: any) {
  if (!budget) return 70
  
  const { min, max } = budget
  if (price >= min && price <= max) {
    // Perfect price range
    const midPoint = (min + max) / 2
    const deviation = Math.abs(price - midPoint) / (max - min)
    return 100 - (deviation * 30) // Score between 70-100
  } else if (price < min) {
    // Below budget - good value
    return 90
  } else {
    // Above budget - penalize
    const overBudget = (price - max) / max
    return Math.max(20, 70 - (overBudget * 100))
  }
}

function calculateFeatureScore(productFeatures: string[], preferredFeatures: string[]) {
  if (!preferredFeatures || preferredFeatures.length === 0) return 75
  
  const matches = productFeatures.filter(feature => 
    preferredFeatures.some(pref => 
      feature.toLowerCase().includes(pref.toLowerCase()) ||
      pref.toLowerCase().includes(feature.toLowerCase())
    )
  )
  
  return Math.min(100, (matches.length / preferredFeatures.length) * 100 + 20)
}

function generateExplanation(product: any, preferences: any, scores: any) {
  const reasons = []
  
  if (scores.priceScore > 80) {
    reasons.push(`Excellent value within your budget range`)
  } else if (scores.priceScore > 60) {
    reasons.push(`Reasonably priced for the features offered`)
  }
  
  if (scores.featureScore > 80) {
    reasons.push(`Matches most of your preferred features`)
  }
  
  if (scores.ratingScore > 85) {
    reasons.push(`Highly rated by users (${product.rating}/5 stars)`)
  }
  
  if (scores.sentimentScore > 85) {
    reasons.push(`Overwhelmingly positive user reviews`)
  }
  
  if (product.discount > 10) {
    reasons.push(`Great deal with ${product.discount}% discount`)
  }
  
  return reasons.length > 0 
    ? reasons.join(', ') + '.'
    : 'Good overall product with balanced features and pricing.'
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { preferences, category, searchQuery } = body
    
    // Get products from the specified category or all categories
    let products = []
    if (category && productDatabase[category as keyof typeof productDatabase]) {
      products = productDatabase[category as keyof typeof productDatabase]
    } else {
      // Search across all categories
      products = Object.values(productDatabase).flat()
    }
    
    // Filter by search query if provided
    if (searchQuery) {
      products = products.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.features.some(feature => 
          feature.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    }
    
    // Calculate AI scores and sort
    const scoredProducts = products.map(product => {
      const aiResult = calculateAIScore(product, preferences)
      return {
        ...product,
        score: aiResult.score,
        explanation: aiResult.explanation,
        breakdown: aiResult.breakdown,
        pros: product.reviews.pros,
        cons: product.reviews.cons
      }
    }).sort((a, b) => b.score - a.score)
    
    // Return top 10 recommendations
    const recommendations = scoredProducts.slice(0, 10)
    
    return NextResponse.json({
      success: true,
      recommendations,
      totalFound: scoredProducts.length,
      searchQuery,
      category,
      preferences
    })
    
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process recommendations' },
      { status: 500 }
    )
  }
}