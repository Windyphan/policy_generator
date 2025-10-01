'use client'

import { useState, useEffect } from 'react'
import {
  ChartBarIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowPathIcon,
  BellIcon,
  CalendarIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  EyeIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/types'

interface WebsiteSummaryProps {
  website: Website
}

export default function WebsiteSummary({ website }: WebsiteSummaryProps) {
  const [isRescanning, setIsRescanning] = useState(false)
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'update',
      title: 'Privacy Policy Update Recommended',
      message: 'New third-party service detected (Hotjar). Consider updating your privacy policy.',
      date: '2024-01-10',
      severity: 'medium',
      action: 'Update Policy'
    },
    {
      id: 2,
      type: 'scan',
      title: 'Scheduled Re-scan Due',
      message: 'Monthly compliance scan is due. Last scan was 28 days ago.',
      date: '2024-01-08',
      severity: 'low',
      action: 'Run Scan'
    },
    {
      id: 3,
      type: 'compliance',
      title: 'GDPR Consent Rate Below Threshold',
      message: 'EU visitor consent rate is 67%. Consider optimizing your consent banner.',
      date: '2024-01-05',
      severity: 'high',
      action: 'Optimize Banner'
    }
  ])

  const [scanSchedule, setScanSchedule] = useState({
    frequency: 'monthly',
    nextScan: '2024-02-15',
    autoUpdate: true,
    notifyChanges: true
  })

  const [policyVersions, setPolicyVersions] = useState([
    {
      id: 1,
      version: '3.2',
      type: 'Privacy Policy',
      date: '2024-01-15',
      changes: ['Added Hotjar tracking disclosure', 'Updated data retention period'],
      status: 'active'
    },
    {
      id: 2,
      version: '3.1',
      type: 'Privacy Policy',
      date: '2024-01-01',
      changes: ['CCPA compliance updates', 'Cookie categorization improvements'],
      status: 'archived'
    },
    {
      id: 3,
      version: '2.1',
      type: 'Cookie Policy',
      date: '2024-01-10',
      changes: ['Added new marketing cookies', 'Updated consent mechanisms'],
      status: 'active'
    }
  ])

  const runReScan = async () => {
    setIsRescanning(true)

    // Simulate scanning process
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Add new notification about scan results
    const newNotification = {
      id: notifications.length + 1,
      type: 'scan',
      title: 'Re-scan Completed',
      message: 'Found 2 new cookies and 1 policy update recommendation.',
      date: new Date().toISOString().split('T')[0],
      severity: 'medium',
      action: 'Review Changes'
    }

    setNotifications(prev => [newNotification, ...prev])
    setIsRescanning(false)
  }

  const dismissNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100 border-red-200'
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200'
      case 'low': return 'text-blue-600 bg-blue-100 border-blue-200'
      default: return 'text-gray-600 bg-gray-100 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'text-green-600'
      case 'needs-review': return 'text-yellow-600'
      case 'action-required': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const complianceScore = 87
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Compliance Score</p>
              <p className={`text-2xl font-bold ${getScoreColor(complianceScore)}`}>
                {complianceScore}%
              </p>
            </div>
            <ShieldCheckIcon className={`w-8 h-8 ${getScoreColor(complianceScore)}`} />
          </div>
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${complianceScore >= 80 ? 'bg-green-500' : complianceScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${complianceScore}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Consent Rate</p>
              <p className="text-2xl font-bold text-gray-900">{website.consentRate}%</p>
            </div>
            <ChartBarIcon className="w-8 h-8 text-blue-500" />
          </div>
          <p className="text-sm text-gray-500 mt-1">+2% from last month</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Last Scan</p>
              <p className="text-2xl font-bold text-gray-900">
                {website.lastScan
                  ? Math.floor((new Date().getTime() - new Date(website.lastScan).getTime()) / (1000 * 60 * 60 * 24))
                  : 'N/A'
                }d
              </p>
            </div>
            <ClockIcon className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-sm text-gray-500 mt-1">ago</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Issues</p>
              <p className="text-2xl font-bold text-red-600">
                {notifications.filter(n => n.severity === 'high').length}
              </p>
            </div>
            <ExclamationTriangleIcon className="w-8 h-8 text-red-500" />
          </div>
          <p className="text-sm text-gray-500 mt-1">requiring attention</p>
        </div>
      </div>

      {/* Notifications & Alerts */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Compliance Alerts</h3>
            <button
              onClick={runReScan}
              disabled={isRescanning}
              className="btn-secondary flex items-center disabled:opacity-50"
            >
              <ArrowPathIcon className={`w-4 h-4 mr-2 ${isRescanning ? 'animate-spin' : ''}`} />
              {isRescanning ? 'Scanning...' : 'Re-scan Now'}
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <CheckCircleIcon className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-900 mb-1">All Clear!</p>
              <p>No compliance issues detected. Your website is up to date.</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div key={notification.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`p-1 rounded-full ${getSeverityColor(notification.severity)}`}>
                      {notification.type === 'update' && <DocumentTextIcon className="w-4 h-4" />}
                      {notification.type === 'scan' && <ArrowPathIcon className="w-4 h-4" />}
                      {notification.type === 'compliance' && <ExclamationTriangleIcon className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{notification.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <span>{notification.date}</span>
                        <span className={`px-2 py-1 rounded-full ${getSeverityColor(notification.severity)}`}>
                          {notification.severity}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="btn-primary text-xs px-3 py-1">
                      {notification.action}
                    </button>
                    <button
                      onClick={() => dismissNotification(notification.id)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Scan Schedule & Automation */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Automated Monitoring</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Scan Schedule</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Frequency</label>
                  <select
                    value={scanSchedule.frequency}
                    onChange={(e) => setScanSchedule(prev => ({ ...prev, frequency: e.target.value }))}
                    className="w-full text-sm border border-gray-300 rounded-md px-3 py-2"
                  >
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                  </select>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">Next scheduled scan:</span>
                  <span className="font-medium text-gray-900">{scanSchedule.nextScan}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Automation Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-700">Auto-update policies</p>
                    <p className="text-xs text-gray-500">Automatically regenerate policies when changes are detected</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={scanSchedule.autoUpdate}
                      onChange={(e) => setScanSchedule(prev => ({ ...prev, autoUpdate: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-700">Email notifications</p>
                    <p className="text-xs text-gray-500">Get notified when issues are detected</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={scanSchedule.notifyChanges}
                      onChange={(e) => setScanSchedule(prev => ({ ...prev, notifyChanges: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Version History */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Policy Version History</h3>
            <button className="btn-secondary text-sm">View All Versions</button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {policyVersions.map((version) => (
            <div key={version.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-sm font-medium text-gray-900">
                      {version.type} v{version.version}
                    </h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      version.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {version.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{version.date}</p>
                  <div className="text-sm text-gray-700">
                    <p className="font-medium mb-1">Changes:</p>
                    <ul className="list-disc list-inside space-y-1">
                      {version.changes.map((change, index) => (
                        <li key={index} className="text-xs">{change}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <button className="p-2 text-gray-400 hover:text-gray-600">
                    <EyeIcon className="w-4 h-4" />
                  </button>
                  {version.status === 'active' && (
                    <button className="p-2 text-gray-400 hover:text-gray-600">
                      <Cog6ToothIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
            <ArrowPathIcon className="w-5 h-5 text-blue-500 mr-3" />
            <span className="text-sm font-medium text-gray-900">Run Full Scan</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
            <DocumentTextIcon className="w-5 h-5 text-green-500 mr-3" />
            <span className="text-sm font-medium text-gray-900">Update Policies</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
            <BellIcon className="w-5 h-5 text-purple-500 mr-3" />
            <span className="text-sm font-medium text-gray-900">Configure Alerts</span>
          </button>
        </div>
      </div>
    </div>
  )
}
