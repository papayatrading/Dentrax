import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3'
import { Product } from './products'

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'me-central-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ''
  }
})

const BUCKET_NAME = process.env.AWS_BUCKET_NAME || '4wk-garage-media'
const PRODUCTS_KEY = 'dentrax/products.json'

// Load products from S3
export async function loadProducts(): Promise<Product[]> {
  try {
    console.log('[loadProducts] Loading from S3:', BUCKET_NAME, PRODUCTS_KEY)
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: PRODUCTS_KEY
    })
    
    const response = await s3Client.send(command)
    const data = await response.Body?.transformToString()
    
    if (data) {
      const products = JSON.parse(data)
      console.log('[loadProducts] Loaded', products.length, 'products from S3')
      return products
    }
  } catch (error: any) {
    if (error.name === 'NoSuchKey') {
      console.log('[loadProducts] No products file found in S3 yet')
    } else {
      console.error('[loadProducts] Error loading from S3:', error.message)
    }
  }
  return []
}

// Save products to S3
export async function saveProducts(products: Product[]): Promise<void> {
  try {
    const data = JSON.stringify(products, null, 2)
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: PRODUCTS_KEY,
      Body: data,
      ContentType: 'application/json'
    })
    
    await s3Client.send(command)
    console.log('[saveProducts] Saved', products.length, 'products to S3')
  } catch (error: any) {
    console.error('[saveProducts] Error saving to S3:', error.message)
    throw error
  }
}
