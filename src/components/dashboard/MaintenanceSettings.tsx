'use client'

import { useState, useEffect } from 'react'
import {
  ClockIcon,
  Cog6ToothIcon,
  PlayIcon,
  PauseIcon,
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  CalendarDaysIcon
} from '@heroicons/react/24/outline'
import { Website } from '@/types'

interface MaintenanceSettingsProps {
  website: Website
}

interface ScanSchedule {
  frequency: 'weekly' | 'monthly' | 'quarterly'
  nextScan: string
  lastScan: string
  isActive: boolean
  autoUpdate: boolean
  notifications: boolean
}

export default function MaintenanceSettings({ website }: MaintenanceSettingsProps) {
  const [scanSchedule, setScanSchedule] = useState<ScanSchedule>({
    frequency: 'monthly',
    nextScan: '2024-02-15T10:00:00Z',
    lastScan: '2024-01-15T10:00:00Z',
    isActive: true,
    autoUpdate: true,
    notifications: true
  })

  const [isRunning, setIsRunning] = useState(false)
  const [lastScanResult, setLastScanResult] = useState<any>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    loadScheduleSettings()
  }, [website.id])

  const loadScheduleSettings = async () => {
    try {
      const response = await fetch(`/api/maintenance?action=get_scheduled_scans&websiteId=${website.id}`)
      if (response.ok) {
        const result = await response.json()
        // Update with actual data when available
      }
    } catch (error) {
      console.error('Error loading schedule:', error)
    }
  }

  const updateScanFrequency = async (frequency: string) => {
    setIsSaving(true)
    try {
      const response = await fetch('/api/maintenance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update_frequency',
          websiteId: website.id,
          frequency
        })
      })

      if (response.ok) {
        setScanSchedule(prev => ({
          ...prev,
          frequency: frequency as any,
          nextScan: calculateNextScan(frequency)
        }))
      }
    } catch (error) {
      console.error('Error updating frequency:', error)
    }
    setIsSaving(false)
  }

  const runManualScan = async () => {
    setIsRunning(true)
    try {
      const response = await fetch('/api/maintenance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'schedule_rescan',
          websiteId: website.id
        })
      })

      if (response.ok) {
        // Run the scan immediately
        const runResponse = await fetch('/api/maintenance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'run_scheduled_scans'
          })
        })

        if (runResponse.ok) {
          const result = await runResponse.json()
          setLastScanResult(result)
          setScanSchedule(prev => ({
            ...prev,
            lastScan: new Date().toISOString(),
            nextScan: calculateNextScan(prev.frequency)
          }))
        }
      }
    } catch (error) {
      console.error('Error running manual scan:', error)
    }
    setIsRunning(false)
  }

  const calculateNextScan = (frequency: string) => {
    const now = new Date()
    switch (frequency) {
      case 'weekly':
        now.setDate(now.getDate() + 7)
        break
      case 'monthly':
        now.setMonth(now.getMonth() + 1)
        break
      case 'quarterly':
        now.setMonth(now.getMonth() + 3)
        break
    }
    return now.toISOString()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getDaysUntilNextScan = () => {
    const next = new Date(scanSchedule.nextScan)
    const now = new Date()
    const diffTime = next.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(0, diffDays)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Maintenance & Monitoring</h3>
          <p className="text-sm text-gray-600">
            Automatically scan for cookie changes and stay compliant
          </p>
        </div>
        <button
          onClick={runManualScan}
          disabled={isRunning}
          className="btn-primary disabled:opacity-50 flex items-center"
        >
          {isRunning ? (
            <ArrowPathIcon className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <PlayIcon className="w-4 h-4 mr-2" />
          )}
          {isRunning ? 'Scanning...' : 'Run Scan Now'}
        </button>
      </div>

      {/* Scan Schedule Card */}
      <div className="bg-white border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <ClockIcon className="w-5 h-5 text-blue-500" />
          <h4 className="text-lg font-medium text-gray-900">Scan Schedule</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Scan Frequency
            </label>
            <select
              value={scanSchedule.frequency}
              onChange={(e) => updateScanFrequency(e.target.value)}
              disabled={isSaving}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
            </select>
            <p className="mt-1 text-xs text-gray-500">
              How often to automatically scan for cookie changes
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Next Scheduled Scan
            </label>
            <div className="flex items-center space-x-2">
              <CalendarDaysIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-900">
                {formatDate(scanSchedule.nextScan)}
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              {getDaysUntilNextScan()} days from now
            </p>
          </div>
        </div>
      </div>

      {/* Automation Settings */}
      <div className="bg-white border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Cog6ToothIcon className="w-5 h-5 text-purple-500" />
          <h4 className="text-lg font-medium text-gray-900">Automation Settings</h4>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">Active Monitoring</label>
              <p className="text-xs text-gray-500">Enable automatic scanning and monitoring</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={scanSchedule.isActive}
                onChange={(e) => setScanSchedule(prev => ({ ...prev, isActive: e.target.checked }))}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">Email Notifications</label>
              <p className="text-xs text-gray-500">Get notified when changes are detected</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={scanSchedule.notifications}
                onChange={(e) => setScanSchedule(prev => ({ ...prev, notifications: e.target.checked }))}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">Auto-Update Banner</label>
              <p className="text-xs text-gray-500">Automatically update banner with new cookie info</p>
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
        </div>
      </div>

      {/* Last Scan Results */}
      <div className="bg-white border rounded-lg p-6">
        <h4 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h4>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <CheckCircleIcon className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-900">Last Scan Completed</p>
                <p className="text-xs text-gray-500">{formatDate(scanSchedule.lastScan)}</p>
              </div>
            </div>
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
              No changes detected
            </span>
          </div>

          {lastScanResult && (
            <div className="border-l-4 border-blue-500 pl-4">
              <h5 className="text-sm font-medium text-gray-900">Latest Scan Result</h5>
              <p className="text-xs text-gray-600 mt-1">
                {lastScanResult.message || 'Scan completed successfully'}
              </p>
              {lastScanResult.results && (
                <div className="mt-2 text-xs text-gray-500">
                  Processed {lastScanResult.results.length} website(s)
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Information Panel */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h5 className="text-sm font-medium text-blue-900 mb-2">How Maintenance Works</h5>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Scheduled scans run automatically based on your frequency setting</li>
          <li>• We detect new cookies and categorize them for your review</li>
          <li>• You'll receive notifications when changes require your attention</li>
          <li>• Your consent banner stays up-to-date with the latest cookie information</li>
          <li>• Historical scan data helps maintain compliance over time</li>
        </ul>
      </div>
    </div>
  )
}
