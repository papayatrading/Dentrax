'use client'

import { useState } from 'react'
import { Package, ShoppingCart, Users, TrendingUp, Plus, Edit, Trash2, Eye } from 'lucide-react'
import Link from 'next/link'

const stats = [
  { label: 'Total Orders', value: '156', icon: ShoppingCart, change: '+12%', color: 'bg-blue-500' },
  { label: 'Products', value: '8', icon: Package, change: '+2', color: 'bg-primary' },
  { label: 'Customers', value: '432', icon: Users, change: '+23%', color: 'bg-cyan-500' },
  { label: 'Revenue', value: '$12,450', icon: TrendingUp, change: '+18%', color: 'bg-sky-500' },
]

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-text">Admin Dashboard</h1>
            <div className="flex items-center gap-4">
              <Link href="/">
                <button className="px-4 py-2 text-gray-600 hover:text-primary transition-colors">
                  View Site
                </button>
              </Link>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                A
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-semibold text-sky-600">{stat.change}</span>
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.label}</h3>
              <p className="text-2xl font-bold text-text">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Link href="/admin/products">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary/20 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text mb-1">Manage Products</h3>
                  <p className="text-gray-600">Add, edit, or remove products</p>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/admin/orders">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary/20 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <ShoppingCart className="w-8 h-8 text-cyan-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text mb-1">View Orders</h3>
                  <p className="text-gray-600">Track and manage customer orders</p>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-text mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'New order received', customer: 'John Doe', time: '5 minutes ago', status: 'pending' },
              { action: 'Product updated', customer: 'Admin', time: '1 hour ago', status: 'completed' },
              { action: 'Order shipped', customer: 'Jane Smith', time: '2 hours ago', status: 'shipped' },
              { action: 'New customer registered', customer: 'Mike Johnson', time: '3 hours ago', status: 'completed' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-semibold text-text">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.customer} • {activity.time}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  activity.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  activity.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                  'bg-sky-100 text-sky-700'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
