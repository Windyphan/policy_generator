'use client'

import { useState } from 'react'
import WebsiteSummary from './WebsiteSummary'
import PolicyGenerator from './PolicyGenerator'
import CookieScanner from './CookieScanner'
import ConsentBanner from './ConsentBanner'
import Installation from './Installation'
import { Website } from '@/types'

interface WebsiteDetailClientProps {
  website: Website & {
    policies?: {
      privacyPolicy: string
      termsOfService: string
      cookiePolicy: string
    }
  }
}

export default function WebsiteDetailClient({ website }: WebsiteDetailClientProps) {
  const [activeTab, setActiveTab] = useState('summary')

  const tabs = [
    { id: 'summary', name: 'Summary', icon: '📊' },
    { id: 'policies', name: 'Policy Generator', icon: '📄' },
    { id: 'scanner', name: 'Cookie Scanner', icon: '🔍' },
    { id: 'banner', name: 'Consent Banner', icon: '⚙️' },
    { id: 'installation', name: 'Installation', icon: '📦' }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'summary':
        return <WebsiteSummary website={website} />
      case 'policies':
        return <PolicyGenerator website={website} />
      case 'scanner':
        return <CookieScanner website={website} />
      case 'banner':
        return <ConsentBanner website={website} />
      case 'installation':
        return <Installation website={website} />
      default:
        return <WebsiteSummary website={website} />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{website.name}</h1>
            <p className="text-gray-600">{website.url}</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="status-badge status-compliant">Compliant</span>
            <button className="btn-secondary">
              View Live Site
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}
