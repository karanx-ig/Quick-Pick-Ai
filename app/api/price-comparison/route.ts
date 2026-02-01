import { NextRequest, NextResponse } from 'next/server'
import { searchProductPrices, setPriceAlert, getPriceHistory } from '../../../lib/priceComparison'

// GET /api/price-comparison?q=product_name
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q')
    const action = searchParams.get('action')

    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      )
    }

    if (action === 'history') {
      const history = await getPriceHistory(query)
      return NextResponse.json({ history })
    }

    const comparisonData = await searchProductPrices(query)
    
    if (!comparisonData) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ 
      success: true, 
      data: comparisonData,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Price comparison API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST /api/price-comparison (for price alerts)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, targetPrice, email, action } = body

    if (action === 'set-alert') {
      if (!productId || !targetPrice || !email) {
        return NextResponse.json(
          { error: 'Missing required fields: productId, targetPrice, email' },
          { status: 400 }
        )
      }

      const success = await setPriceAlert(productId, targetPrice, email)
      
      if (success) {
        return NextResponse.json({ 
          success: true, 
          message: 'Price alert set successfully' 
        })
      } else {
        return NextResponse.json(
          { error: 'Failed to set price alert' },
          { status: 500 }
        )
      }
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Price alert API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}