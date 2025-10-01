"use client";

import { useState, useEffect } from 'react'
import { useAuth } from '@/components/AuthProvider'
import DashboardStats from './DashboardStats'
import WebsiteList from './WebsiteList'
import { fetchWebsites, addWebsite, type Website } from '@/lib/api'

const Dashboard = () => {
  const { user } = useAuth()
  const [websites, setWebsites] = useState<Website[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isFirstTimeUser, setIsFirstTimeUser] = useState(false)

  useEffect(() => {
    loadWebsites()
  }, [])

  const loadWebsites = async () => {
    setIsLoading(true)
    const result = await fetchWebsites()

    if (result.data) {
      setWebsites(result.data)
      setIsFirstTimeUser(result.data.length === 0)
    } else if (result.error) {
      console.error('Failed to load websites:', result.error)
      // For demo purposes, show empty state for first-time users
      setIsFirstTimeUser(true)
    }

    setIsLoading(false)
  }

  const handleAddWebsite = async (name: string, url: string) => {
    const result = await addWebsite({ name, url })

    if (result.data) {
      // Add the new website to the list
      setWebsites(prev => [...prev, result.data!])
      setIsFirstTimeUser(false)
      return { success: true, website: result.data }
    } else {
      return { success: false, error: result.error }
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {isFirstTimeUser ? `Welcome, ${user?.name || 'User'}!` : 'Dashboard'}
        </h1>
        <p className="mt-2 text-gray-600">
          {isFirstTimeUser
            ? "Let's get started by adding your first website to scan for cookie compliance."
            : "Monitor your websites' compliance status and manage cookie consent banners."
          }
        </p>
      </div>

      {!isFirstTimeUser && <DashboardStats websites={websites} />}

      <div className="mt-8">
        <WebsiteList
          websites={websites}
          onAddWebsite={handleAddWebsite}
          isFirstTimeUser={isFirstTimeUser}
        />
      </div>
    </div>
  );
};

export default Dashboard;
