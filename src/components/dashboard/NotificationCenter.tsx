'use client'

import { useState, useEffect } from 'react'
import {
  BellIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  XMarkIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

interface Notification {
  id: string
  websiteId: string
  type: 'cookie_changes_detected' | 'scan_completed' | 'review_required' | 'maintenance'
  title: string
  message: string
  data?: any
  createdAt: string
  read: boolean
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadNotifications()
    // Poll for new notifications every 30 seconds
    const interval = setInterval(loadNotifications, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadNotifications = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/maintenance?action=get_notifications')
      if (response.ok) {
        const result = await response.json()
        setNotifications(result.notifications)
      }
    } catch (error) {
      console.error('Error loading notifications:', error)
    }
    setIsLoading(false)
  }

  const markAsRead = async (notificationId: string) => {
    // Update locally first
    setNotifications(prev => prev.map(n =>
      n.id === notificationId ? { ...n, read: true } : n
    ))

    // In production, would call API to mark as read
    try {
      // await fetch(`/api/notifications/${notificationId}/read`, { method: 'POST' })
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }

  const dismissNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'cookie_changes_detected':
        return <ExclamationTriangleIcon className="w-5 h-5 text-orange-500" />
      case 'scan_completed':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />
      case 'review_required':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
      case 'maintenance':
        return <InformationCircleIcon className="w-5 h-5 text-blue-500" />
      default:
        return <BellIcon className="w-5 h-5 text-gray-500" />
    }
  }

  const getNotificationBadge = (type: string) => {
    const colors = {
      cookie_changes_detected: 'bg-orange-100 text-orange-800',
      scan_completed: 'bg-green-100 text-green-800',
      review_required: 'bg-red-100 text-red-800',
      maintenance: 'bg-blue-100 text-blue-800'
    }

    const labels = {
      cookie_changes_detected: 'Changes Detected',
      scan_completed: 'Scan Complete',
      review_required: 'Review Required',
      maintenance: 'Maintenance'
    }

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'}`}>
        {labels[type as keyof typeof labels] || type}
      </span>
    )
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="relative">
      {/* Notification Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md"
      >
        <BellIcon className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg border z-50">
          <div className="px-4 py-3 border-b">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">Notifications</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {isLoading ? (
              <div className="px-4 py-8 text-center text-gray-500">
                <ClockIcon className="w-8 h-8 mx-auto mb-2 animate-spin" />
                Loading notifications...
              </div>
            ) : notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-500">
                <BellIcon className="w-8 h-8 mx-auto mb-2" />
                <p>No notifications yet</p>
                <p className="text-sm">We'll notify you when there are updates to your websites.</p>
              </div>
            ) : (
              <div className="divide-y">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`px-4 py-4 hover:bg-gray-50 cursor-pointer ${
                      !notification.read ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => !notification.read && markAsRead(notification.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className={`text-sm font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-600'}`}>
                            {notification.title}
                          </p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              dismissNotification(notification.id)
                            }}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-sm text-gray-600 mb-2">
                          {notification.message}
                        </p>

                        <div className="flex items-center justify-between">
                          {getNotificationBadge(notification.type)}
                          <span className="text-xs text-gray-500">
                            {new Date(notification.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        {/* Additional data for cookie changes */}
                        {notification.type === 'cookie_changes_detected' && notification.data && (
                          <div className="mt-2 text-xs text-gray-600">
                            <span className="font-medium">
                              {notification.data.addedCookies} new cookies found
                            </span>
                            {notification.data.removedCookies > 0 && (
                              <span>, {notification.data.removedCookies} removed</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {notifications.length > 0 && (
            <div className="px-4 py-3 border-t bg-gray-50">
              <button
                onClick={() => {
                  // Mark all as read
                  setNotifications(prev => prev.map(n => ({ ...n, read: true })))
                }}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Mark all as read
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
