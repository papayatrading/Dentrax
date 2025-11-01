export interface Order {
  id: string
  customer: {
    name: string
    email: string
    phone: string
  }
  products: Array<{
    id: string
    name: string
    quantity: number
    price: number
    image?: string
  }>
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentMethod: string
  shippingAddress: string
  orderDate: string
  trackingNumber?: string
  deliveredDate?: string
  cancelReason?: string
  notes?: string
}

// In-memory storage (in production, use a database)
let orders: Order[] = [
  {
    id: 'ORD-001',
    customer: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+962 7 9805 5229'
    },
    products: [
      { id: 'fx3', name: 'Dentrax FX3', quantity: 1, price: 89 }
    ],
    total: 89,
    status: 'pending',
    paymentMethod: 'Credit Card',
    shippingAddress: '123 Main St, Amman, Jordan',
    orderDate: new Date('2024-11-01T10:30:00').toISOString(),
    notes: 'Please deliver between 2-4 PM'
  },
  {
    id: 'ORD-002',
    customer: {
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+962 7 1234 5678'
    },
    products: [
      { id: 'tb3-light', name: 'Dentrax TB3 Light', quantity: 2, price: 18.5 },
      { id: 'fx3', name: 'Dentrax FX3', quantity: 1, price: 89 }
    ],
    total: 126,
    status: 'shipped',
    paymentMethod: 'Cash on Delivery',
    shippingAddress: '456 Oak Ave, Irbid, Jordan',
    orderDate: new Date('2024-10-31T14:20:00').toISOString(),
    trackingNumber: 'TRK123456789'
  },
  {
    id: 'ORD-003',
    customer: {
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+962 7 8888 9999'
    },
    products: [
      { id: 'tb3-pro', name: 'Dentrax TB3 Pro', quantity: 1, price: 44.5 }
    ],
    total: 44.5,
    status: 'delivered',
    paymentMethod: 'Credit Card',
    shippingAddress: '789 Pine Rd, Zarqa, Jordan',
    orderDate: new Date('2024-10-28T09:15:00').toISOString(),
    deliveredDate: new Date('2024-10-30T16:45:00').toISOString()
  }
]

export function getAllOrders(): Order[] {
  return orders
}

export function getOrderById(id: string): Order | undefined {
  return orders.find(order => order.id === id)
}

export function createOrder(orderData: Omit<Order, 'id' | 'orderDate' | 'status'>): Order {
  const orderNumber = orders.length + 1
  const newOrder: Order = {
    ...orderData,
    id: `ORD-${String(orderNumber).padStart(3, '0')}`,
    orderDate: new Date().toISOString(),
    status: 'pending'
  }
  
  orders.push(newOrder)
  return newOrder
}

export function updateOrderStatus(id: string, status: Order['status']): Order | null {
  const orderIndex = orders.findIndex(order => order.id === id)
  if (orderIndex === -1) return null
  
  orders[orderIndex] = {
    ...orders[orderIndex],
    status
  }
  
  return orders[orderIndex]
}

export function deleteOrder(id: string): boolean {
  const initialLength = orders.length
  orders = orders.filter(order => order.id !== id)
  return orders.length < initialLength
}
