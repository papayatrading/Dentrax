import { NextResponse } from 'next/server'
import { getAllOrders, createOrder } from '@/lib/orders'

export async function GET() {
  try {
    const orders = getAllOrders()
    return NextResponse.json(orders)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const newOrder = createOrder(body)
    return NextResponse.json(newOrder, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
