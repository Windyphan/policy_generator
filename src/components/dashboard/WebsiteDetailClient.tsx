'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeftIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'
import { fetchWebsite, pollScanStatus, type Website } from '@/lib/api'
import CookieScanner from '@/components/dashboard/CookieScanner'
import ConsentBanner from '@/components/dashboard/ConsentBanner'
import PolicyGenerator from '@/components/dashboard/PolicyGenerator'
import MaintenanceSettings from '@/components/dashboard/MaintenanceSettings'

export default function WebsiteDetailClient() {
  const params = useParams()
  const websiteId = params.id as string
  const [website, setWebsite] = useState<Website | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'scan' | 'banner' | 'policy' | 'maintenance'>('scan')
  const [error, setError] = useState('')

  useEffect(() => {
    loadWebsite()
  }, [websiteId])

  const loadWebsite = async () => {
    setIsLoading(true)
    const result = await fetchWebsite(websiteId)

    if (result.data) {
      setWebsite(result.data)

      // If scan is still pending, start polling
      if (result.data.status === 'pending_scan') {
        pollScanStatus(
          websiteId,
          (updatedWebsite) => {
            setWebsite(updatedWebsite)
          },
          (completedWebsite) => {
            setWebsite(completedWebsite)
            // Auto-switch to scan results when complete
            if (activeTab === 'scan') {
              // Stay on scan tab to show results
            }
          },
          (error) => {
            setError(error)
          }
        )
      }
    } else {
      setError(result.error || 'Failed to load website')
    }

    setIsLoading(false)
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
          <div className="h-32 bg-gray-200 rounded mb-6"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  if (error || !website) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-500 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Website</h3>
          <p className="text-gray-600 mb-4">{error || 'Website not found'}</p>
          <Link href="/dashboard" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const getScanStatusMessage = () => {
    switch (website.status) {
      case 'pending_scan':
        return {
          icon: ClockIcon,
          color: 'text-blue-600',
          message: 'Scan in progress... This may take a few minutes.',
          description: website.currentStep || 'Initializing scan...'
        }
      case 'scan_complete':
        return {
          icon: CheckCircleIcon,
          color: 'text-green-600',
          message: 'Scan completed successfully!',
          description: `Found ${website.cookies?.length || 0} cookies and trackers.`
        }
      case 'review_required':
        return {
          icon: ExclamationTriangleIcon,
          color: 'text-orange-600',
          message: 'Review Required - Changes Detected',
          description: 'New cookies were found during recent scan. Please review and categorize them.'
        }
      default:
        return {
          icon: CheckCircleIcon,
          color: 'text-green-600',
          message: 'Website configured',
          description: 'All setup steps completed.'
        }
    }
  }

  const scanStatus = getScanStatusMessage()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-1" />
          Back to Dashboard
        </Link>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{website.name}</h1>
            <p className="text-gray-600 mt-1">{website.url}</p>
          </div>
        </div>
      </div>

      {/* Scan Status Banner */}
      <div className={`bg-white rounded-lg border p-6 mb-8 ${
        website.status === 'review_required' ? 'border-orange-200 bg-orange-50' : 'border-gray-200'
      }`}>
        <div className="flex items-center">
          <scanStatus.icon className={`h-6 w-6 mr-3 ${scanStatus.color}`} />
          <div className="flex-1">
            <h3 className="text-lg font-medium text-gray-900">{scanStatus.message}</h3>
            <p className="text-gray-600">{scanStatus.description}</p>
          </div>
          {website.status === 'review_required' && (
            <button
              onClick={() => setActiveTab('scan')}
              className="btn-primary"
            >
              Review Changes
            </button>
          )}
        </div>

        {/* Progress Bar for Pending Scans */}
        {website.status === 'pending_scan' && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Progress</span>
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

        {/* Next Steps for First-Time Users */}
        {website.status === 'pending_scan' && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">While you wait...</h4>
            <p className="text-blue-800 text-sm mb-3">
              Our scanner is analyzing your website for cookies and tracking scripts.
              Once complete, you can configure your consent banner and generate privacy policies.
            </p>
            <div className="text-sm text-blue-700">
              <p>• We'll detect all cookies and categorize them automatically</p>
              <p>• Check compliance with GDPR, CCPA, and other regulations</p>
              <p>• Generate the exact code you need for your consent banner</p>
            </div>
          </div>
        )}
      </div>

      {/* Tabs - Show all tabs once scan is complete */}
      {website.status !== 'pending_scan' && (
        <>
          <div className="border-b border-gray-200 mb-8">
            <nav className="-mb-px flex space-x-8">
              {[
                { key: 'scan', label: 'Cookie Scanner', icon: MagnifyingGlassIcon },
                { key: 'banner', label: 'Consent Banner', icon: Cog6ToothIcon },
                { key: 'policy', label: 'Privacy Policy', icon: CheckCircleIcon },
                { key: 'maintenance', label: 'Maintenance', icon: ClockIcon }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                  {key === 'scan' && website.status === 'review_required' && (
                    <span className="ml-2 w-2 h-2 bg-orange-500 rounded-full"></span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div>
            {activeTab === 'scan' && <CookieScanner website={website} />}
            {activeTab === 'banner' && <ConsentBanner website={website} />}
            {activeTab === 'policy' && <PolicyGenerator website={website} />}
            {activeTab === 'maintenance' && <MaintenanceSettings website={website} />}
          </div>
        </>
      )}
    </div>
  )
}
