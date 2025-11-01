import { NextResponse } from 'next/server'
import { getAllProducts, createProduct } from '@/lib/products'

// Disable caching for this route to always return fresh data
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const products = await getAllProducts()
    console.log('[API GET /api/products] Returning', products.length, 'products')
    return NextResponse.json(products, {
      headers: {
        'Cache-Control': 'no-store, must-revalidate',
      }
    })
  } catch (error) {
    console.error('[API GET /api/products] Error:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    console.log('[API POST /api/products] Creating product:', body.name)
    const newProduct = await createProduct(body)
    console.log('[API POST /api/products] Created:', newProduct.id)
    return NextResponse.json(newProduct, { status: 201 })
  } catch (error) {
    console.error('[API POST /api/products] Error:', error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}
