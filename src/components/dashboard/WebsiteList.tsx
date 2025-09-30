import Link from 'next/link'
import {
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  PlusIcon,
  EyeIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/types'

interface WebsiteListProps {
  websites: Website[]
}

export default function WebsiteList({ websites }: WebsiteListProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant':
        return <ShieldCheckIcon className="h-5 w-5 text-success-600" />
      case 'needs-review':
        return <ExclamationTriangleIcon className="h-5 w-5 text-warning-600" />
      case 'action-required':
        return <XCircleIcon className="h-5 w-5 text-danger-600" />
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
      default:
        return null
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Your Websites</h2>
        <button className="btn-primary flex items-center">
          <PlusIcon className="h-4 w-4 mr-2" />
          Add New Website
        </button>
      </div>

      {websites.length === 0 ? (
        <div className="card text-center py-12">
          <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No websites yet</h3>
          <p className="text-gray-600 mb-6">Get started by adding your first website to scan for compliance.</p>
          <button className="btn-primary">Add Your First Website</button>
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

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Consent Rate</p>
                  <div className="flex items-center mt-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className={`h-2 rounded-full ${
                          website.consentRate >= 80 ? 'bg-success-500' :
                          website.consentRate >= 60 ? 'bg-warning-500' : 'bg-danger-500'
                        }`}
                        style={{ width: `${website.consentRate}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{website.consentRate}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Visitors</p>
                  <p className="text-lg font-semibold text-gray-900">{website.visitors.toLocaleString()}</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-600">Last Scan</p>
                <p className="text-sm font-medium text-gray-900">{formatDate(website.lastScan)}</p>
              </div>

              <div className="flex space-x-3">
                <Link
                  href={`/dashboard/websites/${website.id}`}
                  className="flex-1 btn-primary text-center flex items-center justify-center"
                >
                  <Cog6ToothIcon className="h-4 w-4 mr-2" />
                  Manage
                </Link>
                <Link
                  href={`/dashboard/websites/${website.id}/preview`}
                  className="btn-secondary flex items-center justify-center"
                >
                  <EyeIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
