// API utility functions for website management
import { Website as WebsiteType, Cookie } from '@/types'

const API_BASE = '/api'

export interface Website extends WebsiteType {}

export interface AddWebsiteRequest {
  name: string
  url: string
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

// Fetch all websites for the current user
export async function fetchWebsites(): Promise<ApiResponse<Website[]>> {
  try {
    const response = await fetch(`${API_BASE}/websites`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return { data: result.websites }
  } catch (error) {
    console.error('Error fetching websites:', error)
    return { error: 'Failed to fetch websites' }
  }
}

// Add a new website and trigger scan
export async function addWebsite(websiteData: AddWebsiteRequest): Promise<ApiResponse<Website>> {
  try {
    const response = await fetch(`${API_BASE}/websites`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(websiteData),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return { data: result.website, message: result.message }
  } catch (error) {
    console.error('Error adding website:', error)
    return { error: error instanceof Error ? error.message : 'Failed to add website' }
  }
}

// Fetch individual website details and scan status
export async function fetchWebsite(id: string): Promise<ApiResponse<Website>> {
  try {
    const response = await fetch(`${API_BASE}/websites/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    return { data: result.website }
  } catch (error) {
    console.error('Error fetching website:', error)
    return { error: 'Failed to fetch website details' }
  }
}

// Poll website scan status (for real-time updates during scanning)
export async function pollScanStatus(
  websiteId: string,
  onUpdate: (website: Website) => void,
  onComplete: (website: Website) => void,
  onError: (error: string) => void
): Promise<() => void> {
  const pollInterval = 2000 // Poll every 2 seconds

  const poll = async () => {
    const result = await fetchWebsite(websiteId)

    if (result.error) {
      onError(result.error)
      return
    }

    if (result.data) {
      onUpdate(result.data)

      if (result.data.status === 'scan_complete' || result.data.scanProgress === 100) {
        onComplete(result.data)
        return
      }
    }

    // Continue polling if scan is still in progress
    if (result.data?.status === 'pending_scan') {
      setTimeout(poll, pollInterval)
    }
  }

  // Start polling
  poll()

  // Return cleanup function
  return () => {
    // In a real implementation, you'd clear the timeout here
    // For simplicity, we're using setTimeout instead of setInterval
  }
}
