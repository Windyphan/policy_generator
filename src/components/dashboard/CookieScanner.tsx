'use client'

import { useState, useEffect } from 'react'
import {
  MagnifyingGlassIcon,
  PencilIcon,
  CheckIcon,
  XMarkIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  MegaphoneIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'
import { Website, Cookie } from '@/types'

interface CookieScannerProps {
  website: Website
}

export default function CookieScanner({ website }: CookieScannerProps) {
  const [cookies, setCookies] = useState<Cookie[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [editingCookie, setEditingCookie] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('all')

  useEffect(() => {
    loadCookies()
  }, [website.id])

  const loadCookies = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/cookies?websiteId=${website.id}`)
      if (response.ok) {
        const result = await response.json()
        setCookies(result.cookies || [])
      }
    } catch (error) {
      console.error('Error loading cookies:', error)
    }
    setIsLoading(false)
  }

  const updateCookieCategory = async (cookieId: string, newCategory: Cookie['category']) => {
    try {
      const response = await fetch(`/api/cookies/${cookieId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: newCategory })
      })

      if (response.ok) {
        setCookies(prev => prev.map(cookie =>
          cookie.name === cookieId
            ? { ...cookie, category: newCategory }
            : cookie
        ))
        setEditingCookie(null)
      }
    } catch (error) {
      console.error('Error updating cookie:', error)
    }
  }

  const saveAllChanges = async () => {
    setIsSaving(true)
    try {
      const response = await fetch('/api/cookies/bulk-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ websiteId: website.id, cookies })
      })

      if (response.ok) {
        // Show success message
      }
    } catch (error) {
      console.error('Error saving changes:', error)
    }
    setIsSaving(false)
  }

  const filteredCookies = cookies.filter(cookie => {
    const matchesSearch = cookie.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cookie.provider.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || cookie.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const getCategoryIcon = (category: Cookie['category']) => {
    switch (category) {
      case 'necessary':
        return <ShieldCheckIcon className="w-4 h-4 text-green-600" />
      case 'analytics':
        return <ChartBarIcon className="w-4 h-4 text-blue-600" />
      case 'marketing':
        return <MegaphoneIcon className="w-4 h-4 text-purple-600" />
      case 'functional':
        return <Cog6ToothIcon className="w-4 h-4 text-orange-600" />
      default:
        return <ExclamationTriangleIcon className="w-4 h-4 text-gray-600" />
    }
  }

  const getCategoryBadge = (category: Cookie['category']) => {
    const colors = {
      necessary: 'bg-green-100 text-green-800',
      analytics: 'bg-blue-100 text-blue-800',
      marketing: 'bg-purple-100 text-purple-800',
      functional: 'bg-orange-100 text-orange-800'
    }

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[category]}`}>
        {getCategoryIcon(category)}
        <span className="ml-1 capitalize">{category}</span>
      </span>
    )
  }

  const categoryStats = {
    necessary: cookies.filter(c => c.category === 'necessary').length,
    analytics: cookies.filter(c => c.category === 'analytics').length,
    marketing: cookies.filter(c => c.category === 'marketing').length,
    functional: cookies.filter(c => c.category === 'functional').length
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Cookie Scanner Results</h3>
          <p className="text-sm text-gray-600">
            Found {cookies.length} cookies on your website. Review and categorize them below.
          </p>
        </div>
        <button
          onClick={saveAllChanges}
          disabled={isSaving}
          className="btn-primary disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { key: 'necessary', label: 'Necessary', count: categoryStats.necessary, color: 'green' },
          { key: 'analytics', label: 'Analytics', count: categoryStats.analytics, color: 'blue' },
          { key: 'marketing', label: 'Marketing', count: categoryStats.marketing, color: 'purple' },
          { key: 'functional', label: 'Functional', count: categoryStats.functional, color: 'orange' }
        ].map(({ key, label, count, color }) => (
          <div key={key} className="bg-white border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{label}</p>
                <p className="text-2xl font-bold text-gray-900">{count}</p>
              </div>
              {getCategoryIcon(key as Cookie['category'])}
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white border rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search cookies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Categories</option>
              <option value="necessary">Necessary</option>
              <option value="analytics">Analytics</option>
              <option value="marketing">Marketing</option>
              <option value="functional">Functional</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cookies Table */}
      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cookie Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Provider
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCookies.map((cookie) => (
                <tr key={cookie.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{cookie.name}</div>
                      <div className="text-sm text-gray-500">{cookie.domain}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{cookie.provider}</div>
                    <div className="text-sm text-gray-500 max-w-xs truncate">{cookie.description}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingCookie === cookie.name ? (
                      <select
                        value={cookie.category}
                        onChange={(e) => updateCookieCategory(cookie.name, e.target.value as Cookie['category'])}
                        className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        autoFocus
                        onBlur={() => setEditingCookie(null)}
                      >
                        <option value="necessary">Necessary</option>
                        <option value="analytics">Analytics</option>
                        <option value="marketing">Marketing</option>
                        <option value="functional">Functional</option>
                      </select>
                    ) : (
                      getCategoryBadge(cookie.category)
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {cookie.duration}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {editingCookie === cookie.name ? (
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setEditingCookie(null)}
                          className="text-green-600 hover:text-green-900"
                        >
                          <CheckIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingCookie(null)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setEditingCookie(cookie.name)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredCookies.length === 0 && (
        <div className="text-center py-12">
          <MagnifyingGlassIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No cookies found</h3>
          <p className="text-gray-600">
            {searchTerm || filterCategory !== 'all'
              ? 'No cookies match your search criteria.'
              : 'No cookies were detected during the scan.'}
          </p>
        </div>
      )}

      {/* Cookie Information */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Cookie Categories Explained</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <strong>Necessary:</strong> Essential for website functionality
          </div>
          <div>
            <strong>Analytics:</strong> Help understand website usage
          </div>
          <div>
            <strong>Marketing:</strong> Used for advertising and tracking
          </div>
          <div>
            <strong>Functional:</strong> Enhance user experience features
          </div>
        </div>
      </div>
    </div>
  )
}
