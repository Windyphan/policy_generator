'use client'

import { useState, useEffect } from 'react'
import {
  MagnifyingGlassIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  ArrowPathIcon,
  FunnelIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  ShieldCheckIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'
import { Website, Cookie, ScanResult } from '@/types'

interface CookieScannerProps {
  website: Website
}

export default function CookieScanner({ website }: CookieScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showAddCookie, setShowAddCookie] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [scanResults, setScanResults] = useState<ScanResult | null>(null)
  const [newCookie, setNewCookie] = useState<Cookie>({
    name: '',
    domain: website.url.replace('https://', '').replace('http://', ''),
    category: 'necessary',
    provider: '',
    description: '',
    duration: ''
  })

  // Comprehensive cookie database with real-world examples
  const [cookies, setCookies] = useState<Cookie[]>([
    // Analytics cookies
    {
      name: '_ga',
      domain: website.url.replace('https://', '').replace('http://', ''),
      category: 'analytics',
      provider: 'Google Analytics',
      description: 'Used to distinguish users and sessions. The cookie is created when the JavaScript library executes.',
      duration: '2 years'
    },
    {
      name: '_gid',
      domain: website.url.replace('https://', '').replace('http://', ''),
      category: 'analytics',
      provider: 'Google Analytics',
      description: 'Used to distinguish users.',
      duration: '24 hours'
    },
    {
      name: '_gat',
      domain: website.url.replace('https://', '').replace('http://', ''),
      category: 'analytics',
      provider: 'Google Analytics',
      description: 'Used to throttle request rate.',
      duration: '1 minute'
    },
    // Marketing cookies
    {
      name: '_fbp',
      domain: website.url.replace('https://', '').replace('http://', ''),
      category: 'marketing',
      provider: 'Facebook',
      description: 'Facebook Pixel cookie for conversion tracking, optimization and remarketing.',
      duration: '3 months'
    },
    {
      name: '_fbc',
      domain: website.url.replace('https://', '').replace('http://', ''),
      category: 'marketing',
      provider: 'Facebook',
      description: 'Facebook click identifier for conversion tracking.',
      duration: '3 months'
    },
    // Functional cookies
    {
      name: 'PHPSESSID',
      domain: website.url.replace('https://', '').replace('http://', ''),
      category: 'necessary',
      provider: 'Website',
      description: 'Preserves user session state across page requests.',
      duration: 'Session'
    },
    {
      name: 'cookieconsent_status',
      domain: website.url.replace('https://', '').replace('http://', ''),
      category: 'necessary',
      provider: 'Website',
      description: 'Stores the user\'s cookie consent state.',
      duration: '1 year'
    }
  ])

  const scanWebsite = async () => {
    setIsScanning(true)
    setScanProgress(0)

    // Simulate comprehensive scanning process
    const steps = [
      'Analyzing HTML structure...',
      'Detecting JavaScript trackers...',
      'Scanning for cookies...',
      'Identifying third-party services...',
      'Categorizing found cookies...',
      'Generating compliance report...'
    ]

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setScanProgress(((i + 1) / steps.length) * 100)
    }

    // Simulate finding additional cookies
    const discoveredCookies: Cookie[] = [
      {
        name: '__stripe_mid',
        domain: website.url.replace('https://', '').replace('http://', ''),
        category: 'functional',
        provider: 'Stripe',
        description: 'Fraud prevention and secure payment processing.',
        duration: '1 year'
      },
      {
        name: '_hjSessionUser_*',
        domain: website.url.replace('https://', '').replace('http://', ''),
        category: 'analytics',
        provider: 'Hotjar',
        description: 'Hotjar user tracking for heatmaps and session recordings.',
        duration: '1 year'
      },
      {
        name: 'intercom-session-*',
        domain: website.url.replace('https://', '').replace('http://', ''),
        category: 'functional',
        provider: 'Intercom',
        description: 'Customer support chat functionality.',
        duration: '7 days'
      }
    ]

    setCookies(prev => [...prev, ...discoveredCookies])

    const result: ScanResult = {
      websiteId: website.id,
      cookies: [...cookies, ...discoveredCookies],
      trackers: ['Google Analytics', 'Facebook Pixel', 'Stripe', 'Hotjar', 'Intercom'],
      scanDate: new Date().toISOString(),
      status: 'completed'
    }

    setScanResults(result)
    setIsScanning(false)
  }

  const addCookie = () => {
    if (newCookie.name && newCookie.provider) {
      setCookies(prev => [...prev, { ...newCookie }])
      setNewCookie({
        name: '',
        domain: website.url.replace('https://', '').replace('http://', ''),
        category: 'necessary',
        provider: '',
        description: '',
        duration: ''
      })
      setShowAddCookie(false)
    }
  }

  const deleteCookie = (index: number) => {
    setCookies(prev => prev.filter((_, i) => i !== index))
  }

  const filteredCookies = selectedCategory === 'all'
    ? cookies
    : cookies.filter(cookie => cookie.category === selectedCategory)

  const cookieStats = {
    total: cookies.length,
    necessary: cookies.filter(c => c.category === 'necessary').length,
    functional: cookies.filter(c => c.category === 'functional').length,
    analytics: cookies.filter(c => c.category === 'analytics').length,
    marketing: cookies.filter(c => c.category === 'marketing').length
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'necessary': return 'bg-green-100 text-green-800'
      case 'functional': return 'bg-blue-100 text-blue-800'
      case 'analytics': return 'bg-yellow-100 text-yellow-800'
      case 'marketing': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getComplianceStatus = () => {
    const hasMarketing = cookieStats.marketing > 0
    const hasAnalytics = cookieStats.analytics > 0

    if (hasMarketing || hasAnalytics) {
      return {
        status: 'needs-consent',
        message: 'Consent banner required for non-essential cookies',
        color: 'text-yellow-600',
        icon: ExclamationTriangleIcon
      }
    }

    return {
      status: 'compliant',
      message: 'Only essential cookies detected',
      color: 'text-green-600',
      icon: CheckCircleIcon
    }
  }

  const compliance = getComplianceStatus()

  return (
    <div className="space-y-6">
      {/* Scan Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Cookie Scanner</h2>
          <div className="flex space-x-3">
            <button
              onClick={scanWebsite}
              disabled={isScanning}
              className="btn-primary flex items-center disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <ClockIcon className="w-4 h-4 mr-2 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <MagnifyingGlassIcon className="w-4 h-4 mr-2" />
                  Scan Website
                </>
              )}
            </button>
            <button
              onClick={() => setShowAddCookie(true)}
              className="btn-secondary flex items-center"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Add Cookie
            </button>
          </div>
        </div>

        {/* Scan Progress */}
        {isScanning && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Scanning progress</span>
              <span className="text-sm font-medium text-gray-900">{Math.round(scanProgress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Scan Results Summary */}
        {scanResults && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <compliance.icon className={`w-5 h-5 mr-2 ${compliance.color}`} />
                <span className="font-medium text-gray-900">Scan Complete</span>
              </div>
              <span className="text-sm text-gray-500">
                {new Date(scanResults.scanDate).toLocaleDateString()}
              </span>
            </div>
            <p className={`text-sm ${compliance.color} mb-3`}>{compliance.message}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{scanResults.cookies.length}</div>
                <div className="text-xs text-gray-600">Cookies Found</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{scanResults.trackers.length}</div>
                <div className="text-xs text-gray-600">Trackers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{cookieStats.analytics + cookieStats.marketing}</div>
                <div className="text-xs text-gray-600">Need Consent</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{cookieStats.necessary + cookieStats.functional}</div>
                <div className="text-xs text-gray-600">Essential</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Cookie Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-gray-900">{cookieStats.total}</div>
          <div className="text-sm text-gray-600">Total Cookies</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{cookieStats.necessary}</div>
          <div className="text-sm text-gray-600">Necessary</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{cookieStats.functional}</div>
          <div className="text-sm text-gray-600">Functional</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-yellow-600">{cookieStats.analytics}</div>
          <div className="text-sm text-gray-600">Analytics</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
          <div className="text-2xl font-bold text-red-600">{cookieStats.marketing}</div>
          <div className="text-sm text-gray-600">Marketing</div>
        </div>
      </div>

      {/* Cookie List */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Detected Cookies</h3>
            <div className="flex items-center space-x-3">
              <FunnelIcon className="w-4 h-4 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:border-blue-500 focus:outline-none"
              >
                <option value="all">All Categories</option>
                <option value="necessary">Necessary</option>
                <option value="functional">Functional</option>
                <option value="analytics">Analytics</option>
                <option value="marketing">Marketing</option>
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredCookies.map((cookie, index) => (
            <div key={index} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="font-medium text-gray-900">{cookie.name}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(cookie.category)}`}>
                      {cookie.category}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Domain:</span> {cookie.domain}
                    </div>
                    <div>
                      <span className="font-medium">Provider:</span> {cookie.provider}
                    </div>
                    <div>
                      <span className="font-medium">Duration:</span> {cookie.duration}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-gray-700">{cookie.description}</p>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => deleteCookie(index)}
                    className="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCookies.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <MagnifyingGlassIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p>No cookies found in this category.</p>
            <p className="text-sm mt-1">Try running a scan or select a different category.</p>
          </div>
        )}
      </div>

      {/* Add Cookie Modal */}
      {showAddCookie && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Cookie</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cookie Name *</label>
                <input
                  type="text"
                  value={newCookie.name}
                  onChange={(e) => setNewCookie(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., _ga"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Provider *</label>
                <input
                  type="text"
                  value={newCookie.provider}
                  onChange={(e) => setNewCookie(prev => ({ ...prev, provider: e.target.value }))}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., Google Analytics"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={newCookie.category}
                  onChange={(e) => setNewCookie(prev => ({ ...prev, category: e.target.value as Cookie['category'] }))}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                >
                  <option value="necessary">Necessary</option>
                  <option value="functional">Functional</option>
                  <option value="analytics">Analytics</option>
                  <option value="marketing">Marketing</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                <input
                  type="text"
                  value={newCookie.duration}
                  onChange={(e) => setNewCookie(prev => ({ ...prev, duration: e.target.value }))}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., 2 years, Session"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newCookie.description}
                  onChange={(e) => setNewCookie(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="Describe what this cookie does..."
                />
              </div>
            </div>
            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddCookie(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={addCookie}
                disabled={!newCookie.name || !newCookie.provider}
                className="btn-primary disabled:opacity-50"
              >
                Add Cookie
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
