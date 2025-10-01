import { NextRequest, NextResponse } from 'next/server'

// Mock database for scheduled scans
let scheduledScans: any[] = []
let websites: any[] = [
  {
    id: '1',
    name: 'Demo Store',
    url: 'https://example.com',
    userId: '1',
    status: 'compliant',
    lastScan: '2024-01-15',
    scanFrequency: 'weekly', // weekly, monthly, quarterly
    isActive: true
  }
]

// Mock notification queue
let notifications: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { action, websiteId, frequency } = await request.json()

    switch (action) {
      case 'schedule_rescan':
        return await scheduleRescan(websiteId, frequency)
      case 'run_scheduled_scans':
        return await runScheduledScans()
      case 'update_frequency':
        return await updateScanFrequency(websiteId, frequency)
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('Error in maintenance controller:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function scheduleRescan(websiteId: string, frequency?: string) {
  const website = websites.find(w => w.id === websiteId)
  if (!website) {
    return NextResponse.json({ error: 'Website not found' }, { status: 404 })
  }

  // Create scheduled scan job
  const scheduledScan = {
    id: Date.now().toString(),
    websiteId,
    frequency: frequency || website.scanFrequency,
    nextScan: calculateNextScanDate(frequency || website.scanFrequency),
    status: 'scheduled',
    createdAt: new Date().toISOString()
  }

  scheduledScans.push(scheduledScan)

  return NextResponse.json({
    success: true,
    message: 'Re-scan scheduled successfully',
    scheduledScan
  })
}

async function runScheduledScans() {
  const now = new Date()
  const dueScans = scheduledScans.filter(scan =>
    scan.status === 'scheduled' &&
    new Date(scan.nextScan) <= now
  )

  console.log(`Running ${dueScans.length} scheduled scans`)

  const results = []

  for (const scan of dueScans) {
    try {
      // Mark as in progress
      scan.status = 'in_progress'

      // Run the scan (simulate)
      const scanResult = await simulateWebsiteScan(scan.websiteId)

      // Compare with existing cookies and detect changes
      const changeDetection = await detectCookieChanges(scan.websiteId, scanResult.cookies)

      // Update scan record
      scan.status = 'completed'
      scan.completedAt = new Date().toISOString()
      scan.nextScan = calculateNextScanDate(scan.frequency)

      // Handle changes if found
      if (changeDetection.hasChanges) {
        await handleCookieChanges(scan.websiteId, changeDetection)
      }

      results.push({
        websiteId: scan.websiteId,
        success: true,
        changes: changeDetection.hasChanges,
        newCookies: changeDetection.newCookies.length,
        removedCookies: changeDetection.removedCookies.length
      })

    } catch (error) {
      scan.status = 'failed'
      scan.error = error instanceof Error ? error.message : 'Unknown error'

      results.push({
        websiteId: scan.websiteId,
        success: false,
        error: scan.error
      })
    }
  }

  return NextResponse.json({
    success: true,
    message: `Processed ${dueScans.length} scheduled scans`,
    results
  })
}

async function updateScanFrequency(websiteId: string, frequency: string) {
  const website = websites.find(w => w.id === websiteId)
  if (!website) {
    return NextResponse.json({ error: 'Website not found' }, { status: 404 })
  }

  website.scanFrequency = frequency

  // Update existing scheduled scans
  const existingScans = scheduledScans.filter(s => s.websiteId === websiteId)
  existingScans.forEach(scan => {
    scan.frequency = frequency
    scan.nextScan = calculateNextScanDate(frequency)
  })

  return NextResponse.json({
    success: true,
    message: 'Scan frequency updated successfully'
  })
}

function calculateNextScanDate(frequency: string): string {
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
    default:
      now.setMonth(now.getMonth() + 1) // Default to monthly
  }

  return now.toISOString()
}

async function simulateWebsiteScan(websiteId: string) {
  // Simulate website scanning with potential new cookies
  await new Promise(resolve => setTimeout(resolve, 2000))

  const basecookies = [
    {
      name: '_ga',
      domain: 'example.com',
      category: 'analytics',
      provider: 'Google Analytics',
      description: 'Used to distinguish users and sessions',
      duration: '2 years'
    },
    {
      name: '_fbp',
      domain: 'example.com',
      category: 'marketing',
      provider: 'Facebook',
      description: 'Facebook Pixel cookie for conversion tracking',
      duration: '3 months'
    }
  ]

  // Randomly add new cookies to simulate changes
  const possibleNewCookies = [
    {
      name: '_hjid',
      domain: 'example.com',
      category: 'unknown', // New cookies start as unknown
      provider: 'Hotjar',
      description: 'Hotjar user identifier',
      duration: '1 year'
    },
    {
      name: '_gtag',
      domain: 'example.com',
      category: 'unknown',
      provider: 'Google Tag Manager',
      description: 'Google Tag Manager cookie',
      duration: '2 years'
    },
    {
      name: 'intercom-id',
      domain: 'example.com',
      category: 'unknown',
      provider: 'Intercom',
      description: 'Intercom visitor identifier',
      duration: '10 months'
    }
  ]

  // 30% chance of finding new cookies
  const foundCookies = [...basecookies]
  if (Math.random() < 0.3) {
    const randomNew = possibleNewCookies[Math.floor(Math.random() * possibleNewCookies.length)]
    foundCookies.push(randomNew)
  }

  return {
    websiteId,
    cookies: foundCookies,
    scanDate: new Date().toISOString(),
    status: 'completed'
  }
}

async function detectCookieChanges(websiteId: string, newCookies: any[]) {
  // Get existing cookies from database (mock)
  const existingCookies = [
    {
      name: '_ga',
      domain: 'example.com',
      category: 'analytics',
      provider: 'Google Analytics'
    },
    {
      name: '_fbp',
      domain: 'example.com',
      category: 'marketing',
      provider: 'Facebook'
    }
  ]

  // Compare cookies
  const existingNames = existingCookies.map(c => c.name)
  const newNames = newCookies.map(c => c.name)

  const addedCookies = newCookies.filter(c => !existingNames.includes(c.name))
  const removedCookies = existingCookies.filter(c => !newNames.includes(c.name))

  const hasChanges = addedCookies.length > 0 || removedCookies.length > 0

  return {
    hasChanges,
    newCookies: addedCookies,
    removedCookies,
    summary: {
      added: addedCookies.length,
      removed: removedCookies.length,
      total: newCookies.length
    }
  }
}

async function handleCookieChanges(websiteId: string, changeDetection: any) {
  // Update website status to require review
  const website = websites.find(w => w.id === websiteId)
  if (website) {
    website.status = 'review_required'
    website.lastChangeDetected = new Date().toISOString()
  }

  // Add new cookies with needs_review status
  for (const newCookie of changeDetection.newCookies) {
    // In production, this would insert into cookies table
    console.log('Adding new cookie for review:', newCookie.name)
  }

  // Create notification for user
  const notification = {
    id: Date.now().toString(),
    websiteId,
    type: 'cookie_changes_detected',
    title: 'New cookies detected on your website',
    message: `We found ${changeDetection.newCookies.length} new cookies that need your review.`,
    data: {
      addedCookies: changeDetection.newCookies.length,
      removedCookies: changeDetection.removedCookies.length
    },
    createdAt: new Date().toISOString(),
    read: false
  }

  notifications.push(notification)

  // In production, trigger email notification here
  await sendEmailNotification(websiteId, notification)

  console.log(`Cookie changes detected for website ${websiteId}:`, changeDetection.summary)
}

async function sendEmailNotification(websiteId: string, notification: any) {
  // In production, this would send actual emails
  // For now, we'll just log the email that would be sent

  const website = websites.find(w => w.id === websiteId)
  if (!website) return

  const emailContent = {
    to: 'user@example.com', // Would get from user record
    subject: 'ComplianceKit: New cookies detected on your website',
    body: `
      Hi there,
      
      We've detected changes to the cookies on your website "${website.name}" (${website.url}).
      
      Summary:
      - ${notification.data.addedCookies} new cookies found
      - ${notification.data.removedCookies} cookies removed
      
      Please log in to your ComplianceKit dashboard to review and categorize these changes.
      
      This helps ensure your website stays compliant with privacy regulations.
      
      Best regards,
      The ComplianceKit Team
    `
  }

  console.log('Email notification sent:', emailContent)

  // In production, integrate with email service like SendGrid, Mailgun, etc.
  return true
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const action = searchParams.get('action')

    switch (action) {
      case 'get_scheduled_scans':
        return NextResponse.json({ scheduledScans })
      case 'get_notifications':
        const websiteId = searchParams.get('websiteId')
        const userNotifications = websiteId
          ? notifications.filter(n => n.websiteId === websiteId)
          : notifications
        return NextResponse.json({ notifications: userNotifications })
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('Error in maintenance GET:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
