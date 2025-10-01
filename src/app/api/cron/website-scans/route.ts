import { NextRequest, NextResponse } from 'next/server'

/**
 * Cron Job Endpoint for Automated Website Re-scanning
 *
 * This endpoint should be called by a scheduled job (cron) service like:
 * - Vercel Cron Jobs
 * - GitHub Actions
 * - External cron services (cron-job.org)
 * - Server cron jobs
 *
 * Schedule examples:
 * - Weekly: "0 2 * * 1" (Every Monday at 2 AM)
 * - Monthly: "0 2 1 * *" (1st of every month at 2 AM)
 */

export async function GET(request: NextRequest) {
  try {
    // Verify the request is from authorized source
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET || 'dev-secret-key'

    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    console.log('🕐 Cron job started:', new Date().toISOString())

    // Get all active websites that need scanning
    const websitesToScan = await getWebsitesForScheduledScan()

    if (websitesToScan.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No websites due for scanning',
        scanned: 0
      })
    }

    console.log(`📊 Found ${websitesToScan.length} websites due for scanning`)

    // Queue re-scans for all due websites
    const scanResults = []

    for (const website of websitesToScan) {
      try {
        // Call maintenance API to run scan
        const response = await fetch(`${getBaseUrl(request)}/api/maintenance`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'schedule_rescan',
            websiteId: website.id
          })
        })

        if (response.ok) {
          scanResults.push({
            websiteId: website.id,
            websiteName: website.name,
            success: true
          })
        } else {
          throw new Error(`HTTP ${response.status}`)
        }
      } catch (error) {
        scanResults.push({
          websiteId: website.id,
          websiteName: website.name,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    }

    // Execute all scheduled scans
    const executionResponse = await fetch(`${getBaseUrl(request)}/api/maintenance`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'run_scheduled_scans'
      })
    })

    const executionResult = await executionResponse.json()

    console.log('✅ Cron job completed:', {
      websitesScanned: scanResults.length,
      successful: scanResults.filter(r => r.success).length,
      failed: scanResults.filter(r => !r.success).length
    })

    return NextResponse.json({
      success: true,
      message: 'Scheduled scans completed',
      summary: {
        totalWebsites: scanResults.length,
        successful: scanResults.filter(r => r.success).length,
        failed: scanResults.filter(r => !r.success).length
      },
      results: scanResults,
      execution: executionResult
    })

  } catch (error) {
    console.error('❌ Cron job error:', error)
    return NextResponse.json(
      { error: 'Cron job failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

async function getWebsitesForScheduledScan() {
  // Mock implementation - in production, this would query your database
  const now = new Date()
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  // Mock websites that are due for scanning
  const mockWebsites = [
    {
      id: '1',
      name: 'Demo Store',
      url: 'https://example.com',
      userId: 'user1',
      scanFrequency: 'weekly',
      lastScan: oneWeekAgo.toISOString(),
      isActive: true
    },
    {
      id: '2',
      name: 'E-commerce Site',
      url: 'https://shop.example.com',
      userId: 'user2',
      scanFrequency: 'monthly',
      lastScan: oneMonthAgo.toISOString(),
      isActive: true
    }
  ]

  // Filter websites that are due for scanning
  return mockWebsites.filter(website => {
    if (!website.isActive) return false

    const lastScan = new Date(website.lastScan)
    const daysSinceLastScan = (now.getTime() - lastScan.getTime()) / (1000 * 60 * 60 * 24)

    switch (website.scanFrequency) {
      case 'weekly':
        return daysSinceLastScan >= 7
      case 'monthly':
        return daysSinceLastScan >= 30
      case 'quarterly':
        return daysSinceLastScan >= 90
      default:
        return daysSinceLastScan >= 30 // Default to monthly
    }
  })
}

function getBaseUrl(request: NextRequest) {
  const host = request.headers.get('host')
  const protocol = request.headers.get('x-forwarded-proto') || 'http'
  return `${protocol}://${host}`
}

// Handle POST for manual cron trigger (development/testing)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (body.action === 'manual_trigger') {
      // Allow manual triggering in development
      return GET(request)
    }

    return NextResponse.json(
      { error: 'Invalid action for cron endpoint' },
      { status: 400 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    )
  }
}
