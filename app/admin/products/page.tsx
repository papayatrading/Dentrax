'use client'

import { useState, useEffect } from 'react'

export default function ProductsManagement() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<any>(null)

  // Fetch products from API
  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  // Save product (create or update)
  const handleSave = async (productData: any) => {
    try {
      if (editingProduct) {
        // Update existing product
        const response = await fetch(`/api/products/${editingProduct.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData)
        })
        
        if (response.ok) {
          const updated = await response.json()
          console.log('Product updated:', updated)
          await fetchProducts() // Refresh list
          setEditingProduct(null)
          setShowAddModal(false)
          alert('Product updated successfully!')
        } else {
          const error = await response.json()
          console.error('Update failed:', error)
          alert('Failed to update product: ' + (error.error || 'Unknown error'))
        }
      } else {
        // Create new product
        console.log('Creating product with data:', productData)
        const response = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData)
        })
        
        if (response.ok) {
          const created = await response.json()
          console.log('Product created:', created)
          await fetchProducts() // Refresh list
          setShowAddModal(false)
          alert('Product added successfully! ID: ' + created.id)
        } else {
          const error = await response.json()
          console.error('Create failed:', error)
          alert('Failed to create product: ' + (error.error || 'Unknown error'))
        }
      }
    } catch (error) {
      console.error('Failed to save product:', error)
      alert('Error saving product: ' + error)
    }
  }

  // Delete product
  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        await fetchProducts() // Refresh list
      }
    } catch (error) {
      console.error('Failed to delete product:', error)
    }
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Products Management</h1>
          <p className="text-gray-600">Manage your product catalog</p>
        </div>

        {/* Filters and Add Button */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              {/* Search */}
              <input
                type="text"
                placeholder="Search products..."
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {/* Category Filter */}
              <select
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="Water Flosser">Water Flosser</option>
                <option value="Sonic Toothbrush">Sonic Toothbrush</option>
                <option value="Travel Toothbrush">Travel Toothbrush</option>
              </select>
            </div>

            {/* Add Product Button */}
            <button
              onClick={() => {
                setEditingProduct(null)
                setShowAddModal(true)
              }}
              className="px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors whitespace-nowrap"
            >
              + Add Product
            </button>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Product</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Price</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Stock</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <p className="text-sm text-gray-500">SKU: {product.sku || 'N/A'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{product.category}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900">${product.price}</p>
                        {product.originalPrice && (
                          <p className="text-sm text-gray-500 line-through">${product.originalPrice}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        product.stock > 20 ? 'bg-green-100 text-green-700' :
                        product.stock > 0 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {product.stock} units
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        product.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingProduct(product)
                            setShowAddModal(true)
                          }}
                          className="px-3 py-1 text-sm bg-cyan-50 text-cyan-600 rounded hover:bg-cyan-100 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found</p>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-600 text-sm mb-1">Total Products</p>
            <p className="text-3xl font-bold text-gray-900">{products.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-600 text-sm mb-1">Active Products</p>
            <p className="text-3xl font-bold text-green-600">
              {products.filter(p => p.status === 'active').length}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-600 text-sm mb-1">Low Stock</p>
            <p className="text-3xl font-bold text-yellow-600">
              {products.filter(p => p.stock < 20 && p.stock > 0).length}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-gray-600 text-sm mb-1">Out of Stock</p>
            <p className="text-3xl font-bold text-red-600">
              {products.filter(p => p.stock === 0).length}
            </p>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <ProductModal
          product={editingProduct}
          onClose={() => {
            setShowAddModal(false)
            setEditingProduct(null)
          }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

// Product Modal Component
function ProductModal({ product, onClose, onSave }: any) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    category: product?.category || 'Water Flosser',
    price: product?.price || 0,
    originalPrice: product?.originalPrice || 0,
    stock: product?.stock || 0,
    status: product?.status || 'active',
    image: product?.image || '',
    gallery: product?.gallery || [],
    tagline: product?.tagline || '',
    description: product?.description || '',
    longDescription: product?.longDescription || '',
    sku: product?.sku || '',
    warranty: product?.warranty || '24 months',
    rating: product?.rating || 4.5,
    reviews: product?.reviews || 0,
    highlights: product?.highlights || [],
    features: product?.features || [],
    benefits: product?.benefits || [],
    specifications: product?.specifications || {},
    inBox: product?.inBox || [],
    usage: product?.usage || ''
  })

  const [highlightInput, setHighlightInput] = useState('')
  const [benefitInput, setBenefitInput] = useState('')
  const [featureTitle, setFeatureTitle] = useState('')
  const [featureDesc, setFeatureDesc] = useState('')
  const [specKey, setSpecKey] = useState('')
  const [specValue, setSpecValue] = useState('')
  const [inBoxItem, setInBoxItem] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-4xl w-full my-8">
        <div className="p-6 border-b sticky top-0 bg-white z-10 rounded-t-xl">
          <h2 className="text-2xl font-bold text-gray-900">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>
          <p className="text-sm text-gray-600 mt-1">Fill in all product details below</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* Basic Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b">Basic Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Water Flosser">Water Flosser</option>
                <option value="Sonic Toothbrush">Sonic Toothbrush</option>
                <option value="Travel Toothbrush">Travel Toothbrush</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
              <input
                type="number"
                step="0.01"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Original Price ($)</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.originalPrice}
                onChange={(e) => setFormData({...formData, originalPrice: parseFloat(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
              <input
                type="number"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.sku}
                onChange={(e) => setFormData({...formData, sku: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input
                type="text"
                required
                placeholder="/images/product-name.webp"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
              />
              <p className="mt-1 text-xs text-gray-500">
                Use web path format: <code className="bg-gray-100 px-1 rounded">/images/filename.webp</code> 
                (not absolute file paths)
              </p>
            </div>
            </div>
          </div>

          {/* Product Descriptions */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b">Product Descriptions</h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
              value={formData.tagline}
              onChange={(e) => setFormData({...formData, tagline: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Long Description</label>
            <textarea
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
              value={formData.longDescription}
              onChange={(e) => setFormData({...formData, longDescription: e.target.value})}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Warranty</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.warranty}
                onChange={(e) => setFormData({...formData, warranty: e.target.value})}
                placeholder="e.g., 24 months"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.rating}
                onChange={(e) => setFormData({...formData, rating: parseFloat(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reviews Count</label>
              <input
                type="number"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.reviews}
                onChange={(e) => setFormData({...formData, reviews: parseInt(e.target.value)})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Usage Instructions</label>
              <textarea
                rows={2}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={formData.usage}
                onChange={(e) => setFormData({...formData, usage: e.target.value})}
                placeholder="How to use the product"
              />
            </div>
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b">Product Details</h3>
            
            {/* Highlights Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Highlights</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={highlightInput}
                onChange={(e) => setHighlightInput(e.target.value)}
                placeholder="Add a highlight"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    if (highlightInput.trim()) {
                      setFormData({...formData, highlights: [...formData.highlights, highlightInput.trim()]})
                      setHighlightInput('')
                    }
                  }
                }}
              />
              <button
                type="button"
                onClick={() => {
                  if (highlightInput.trim()) {
                    setFormData({...formData, highlights: [...formData.highlights, highlightInput.trim()]})
                    setHighlightInput('')
                  }
                }}
                className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.highlights.map((highlight: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                  <span className="flex-1 text-sm">{highlight}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        highlights: formData.highlights.filter((_: any, i: number) => i !== idx)
                      })
                    }}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="border-t pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Benefits</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={benefitInput}
                onChange={(e) => setBenefitInput(e.target.value)}
                placeholder="Add a benefit"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    if (benefitInput.trim()) {
                      setFormData({...formData, benefits: [...formData.benefits, benefitInput.trim()]})
                      setBenefitInput('')
                    }
                  }
                }}
              />
              <button
                type="button"
                onClick={() => {
                  if (benefitInput.trim()) {
                    setFormData({...formData, benefits: [...formData.benefits, benefitInput.trim()]})
                    setBenefitInput('')
                  }
                }}
                className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.benefits.map((benefit: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                  <span className="flex-1 text-sm">{benefit}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        benefits: formData.benefits.filter((_: any, i: number) => i !== idx)
                      })
                    }}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Features Section */}
          <div className="border-t pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Features</label>
            <div className="grid grid-cols-1 gap-2 mb-2">
              <input
                type="text"
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={featureTitle}
                onChange={(e) => setFeatureTitle(e.target.value)}
                placeholder="Feature title"
              />
              <input
                type="text"
                className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={featureDesc}
                onChange={(e) => setFeatureDesc(e.target.value)}
                placeholder="Feature description"
              />
              <button
                type="button"
                onClick={() => {
                  if (featureTitle.trim() && featureDesc.trim()) {
                    setFormData({
                      ...formData,
                      features: [...formData.features, { title: featureTitle.trim(), description: featureDesc.trim() }]
                    })
                    setFeatureTitle('')
                    setFeatureDesc('')
                  }
                }}
                className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
              >
                Add Feature
              </button>
            </div>
            <div className="space-y-2">
              {formData.features.map((feature: any, idx: number) => (
                <div key={idx} className="bg-gray-50 p-3 rounded">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium text-sm">{feature.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({
                          ...formData,
                          features: formData.features.filter((_: any, i: number) => i !== idx)
                        })
                      }}
                      className="text-red-600 hover:text-red-700 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Specifications Section */}
          <div className="border-t pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Specifications</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={specKey}
                onChange={(e) => setSpecKey(e.target.value)}
                placeholder="Spec name (e.g., Battery Life)"
              />
              <input
                type="text"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={specValue}
                onChange={(e) => setSpecValue(e.target.value)}
                placeholder="Spec value (e.g., 30 days)"
              />
              <button
                type="button"
                onClick={() => {
                  if (specKey.trim() && specValue.trim()) {
                    setFormData({
                      ...formData,
                      specifications: { ...formData.specifications, [specKey.trim()]: specValue.trim() }
                    })
                    setSpecKey('')
                    setSpecValue('')
                  }
                }}
                className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 whitespace-nowrap"
              >
                Add Spec
              </button>
            </div>
            <div className="space-y-2">
              {Object.entries(formData.specifications).map(([key, value], idx) => (
                <div key={idx} className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                  <span className="flex-1 text-sm"><strong>{key}:</strong> {value as string}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const newSpecs = { ...formData.specifications }
                      delete newSpecs[key]
                      setFormData({ ...formData, specifications: newSpecs })
                    }}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* In Box Section */}
          <div className="border-t pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">In The Box</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500"
                value={inBoxItem}
                onChange={(e) => setInBoxItem(e.target.value)}
                placeholder="Add an item"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    if (inBoxItem.trim()) {
                      setFormData({...formData, inBox: [...formData.inBox, inBoxItem.trim()]})
                      setInBoxItem('')
                    }
                  }
                }}
              />
              <button
                type="button"
                onClick={() => {
                  if (inBoxItem.trim()) {
                    setFormData({...formData, inBox: [...formData.inBox, inBoxItem.trim()]})
                    setInBoxItem('')
                  }
                }}
                className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.inBox.map((item: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                  <span className="flex-1 text-sm">{item}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        inBox: formData.inBox.filter((_: any, i: number) => i !== idx)
                      })
                    }}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t bg-white sticky bottom-0">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
            >
              {product ? 'Update Product' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
