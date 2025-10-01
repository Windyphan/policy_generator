import { useState } from 'react'
import Link from 'next/link'
import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  PlusIcon,
  EyeIcon,
  Cog6ToothIcon,
  ClockIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/lib/api'
import { pollScanStatus } from '@/lib/api'

interface WebsiteListProps {
  websites: Website[]
  onAddWebsite: (name: string, url: string) => Promise<{ success: boolean; website?: Website; error?: string }>
  isFirstTimeUser: boolean
}

export default function WebsiteList({ websites, onAddWebsite, isFirstTimeUser }: WebsiteListProps) {
  const [showAddModal, setShowAddModal] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [addError, setAddError] = useState('')
  const [formData, setFormData] = useState({ name: '', url: '' })
  const [scanningWebsites, setScanningWebsites] = useState<Set<string>>(new Set())

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsAdding(true)
    setAddError('')

    // Validate URL format
    try {
      const url = formData.url.startsWith('http') ? formData.url : `https://${formData.url}`
      new URL(url)

      const result = await onAddWebsite(formData.name, url)

      if (result.success && result.website) {
        setShowAddModal(false)
        setFormData({ name: '', url: '' })

        // Start polling for scan progress if website is in pending_scan status
        if (result.website.status === 'pending_scan') {
          setScanningWebsites(prev => {
            const newSet = new Set(prev)
            newSet.add(result.website!.id)
            return newSet
          })

          pollScanStatus(
            result.website.id,
            (updatedWebsite) => {
              // Update scan progress in real-time
            },
            (completedWebsite) => {
              setScanningWebsites(prev => {
                const newSet = new Set(prev)
                newSet.delete(completedWebsite.id)
                return newSet
              })
            },
            (error) => {
              console.error('Scan polling error:', error)
              setScanningWebsites(prev => {
                const newSet = new Set(prev)
                newSet.delete(result.website!.id)
                return newSet
              })
            }
          )
        }
      } else {
        setAddError(result.error || 'Failed to add website')
      }
    } catch (error) {
      setAddError('Please enter a valid URL (e.g., mywebsite.com or https://mywebsite.com)')
    }

    setIsAdding(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant':
        return <ShieldCheckIcon className="h-5 w-5 text-success-600" />
      case 'needs-review':
        return <ExclamationTriangleIcon className="h-5 w-5 text-warning-600" />
      case 'action-required':
        return <XCircleIcon className="h-5 w-5 text-danger-600" />
      case 'pending_scan':
      case 'scan_complete':
        return <ClockIcon className="h-5 w-5 text-blue-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'compliant':
        return <span className="status-badge status-compliant">Compliant</span>
      case 'needs-review':
        return <span className="status-badge status-warning">Needs Review</span>
      case 'action-required':
        return <span className="status-badge status-danger">Action Required</span>
      case 'pending_scan':
        return <span className="status-badge bg-blue-100 text-blue-800">Scanning...</span>
      case 'scan_complete':
        return <span className="status-badge bg-green-100 text-green-800">Scan Complete</span>
      default:
        return null
    }
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Never'
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          {isFirstTimeUser ? 'Add Your First Website' : 'Your Websites'}
        </h2>
        {!isFirstTimeUser && (
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Add New Website
          </button>
        )}
      </div>

      {websites.length === 0 ? (
        <div className="card text-center py-12">
          <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {isFirstTimeUser ? 'Ready to get started?' : 'No websites yet'}
          </h3>
          <p className="text-gray-600 mb-6">
            {isFirstTimeUser
              ? "Add your website and we'll scan it for cookies and compliance issues. This usually takes 2-3 minutes."
              : "Get started by adding your first website to scan for compliance."
            }
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            {isFirstTimeUser ? 'Add Your Website' : 'Add Your First Website'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {websites.map((website) => (
            <div key={website.id} className="card hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  {getStatusIcon(website.status)}
                  <div className="ml-3">
                    <h3 className="text-lg font-medium text-gray-900">{website.name}</h3>
                    <p className="text-sm text-gray-500">{website.url}</p>
                  </div>
                </div>
                {getStatusBadge(website.status)}
              </div>

              {/* Show scan progress for pending scans */}
              {website.status === 'pending_scan' && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">
                      {website.currentStep || 'Initializing scan...'}
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      {Math.round(website.scanProgress || 0)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${website.scanProgress || 0}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Show stats for completed websites */}
              {website.status !== 'pending_scan' && (
                <>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-gray-600">Consent Rate</p>
                      <div className="flex items-center mt-1">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className={`h-2 rounded-full ${
                              (website.consentRate || 0) >= 80 ? 'bg-success-500' :
                              (website.consentRate || 0) >= 60 ? 'bg-warning-500' : 'bg-danger-500'
                            }`}
                            style={{ width: `${website.consentRate || 0}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{website.consentRate || 0}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Visitors</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {(website.visitors || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm text-gray-600">Last Scan</p>
                    <p className="text-sm font-medium text-gray-900">{formatDate(website.lastScan)}</p>
                  </div>
                </>
              )}

              <div className="flex space-x-3">
                <Link
                  href={`/dashboard/websites/${website.id}`}
                  className={`flex-1 text-center flex items-center justify-center ${
                    website.status === 'pending_scan' 
                      ? 'btn-secondary opacity-50 cursor-not-allowed' 
                      : 'btn-primary'
                  }`}
                >
                  <Cog6ToothIcon className="h-4 w-4 mr-2" />
                  {website.status === 'pending_scan' ? 'Scanning...' : 'Manage'}
                </Link>
                {website.status !== 'pending_scan' && (
                  <Link
                    href={`/dashboard/websites/${website.id}/preview`}
                    className="btn-secondary flex items-center justify-center"
                  >
                    <EyeIcon className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Website Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Add New Website</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {addError && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                  {addError}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Website Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., My E-commerce Store"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Website URL *
                </label>
                <input
                  type="text"
                  value={formData.url}
                  onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., mystore.com or https://mystore.com"
                  required
                />
                <p className="mt-1 text-xs text-gray-500">
                  Enter your full website URL. We'll scan your homepage and key pages for cookies.
                </p>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn-secondary"
                  disabled={isAdding}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isAdding || !formData.name || !formData.url}
                  className="btn-primary disabled:opacity-50"
                >
                  {isAdding ? 'Adding...' : 'Start Scan & Configure'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
