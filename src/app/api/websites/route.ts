import { NextRequest, NextResponse } from 'next/server'

// Mock database for demo purposes
// In production, this would be your actual database
let websites: any[] = []
let scanJobs: any[] = []

export async function GET(request: NextRequest) {
  try {
    // In production, you'd get user ID from JWT token
    const userId = '1' // Mock user ID

    const userWebsites = websites.filter(w => w.userId === userId)
    return NextResponse.json({ websites: userWebsites })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch websites' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, url } = await request.json()

    // Validate input
    if (!name || !url) {
      return NextResponse.json(
        { error: 'Name and URL are required' },
        { status: 400 }
      )
    }

    // Validate URL format
    try {
      new URL(url)
    } catch {
      return NextResponse.json(
        { error: 'Invalid URL format' },
        { status: 400 }
      )
    }

    // In production, get user ID from JWT token
    const userId = '1' // Mock user ID

    // Create website record
    const website = {
      id: Date.now().toString(),
      userId,
      name,
      url,
      status: 'pending_scan',
      createdAt: new Date().toISOString(),
      scanProgress: 0
    }

    websites.push(website)

    // Add scan job to queue (in production, this would be Redis/BullMQ)
    const scanJob = {
      id: `scan_${website.id}`,
      websiteId: website.id,
      url: website.url,
      status: 'queued',
      createdAt: new Date().toISOString()
    }

    scanJobs.push(scanJob)

    // Start background scan simulation
    setTimeout(() => simulateScan(website.id), 1000)

    return NextResponse.json({
      website,
      message: 'Website added successfully. Scan initiated.'
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add website' },
      { status: 500 }
    )
  }
}

// Simulate the background scanning process
async function simulateScan(websiteId: string) {
  const website = websites.find(w => w.id === websiteId)
  if (!website) return

  const scanSteps = [
    'Launching headless browser...',
    'Navigating to website...',
    'Analyzing page structure...',
    'Detecting JavaScript trackers...',
    'Scanning for cookies...',
    'Categorizing found cookies...',
    'Generating compliance report...'
  ]

  for (let i = 0; i < scanSteps.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 2000))

    website.scanProgress = ((i + 1) / scanSteps.length) * 100
    website.currentStep = scanSteps[i]

    if (i === scanSteps.length - 1) {
      // Complete the scan
      website.status = 'scan_complete'
      website.lastScan = new Date().toISOString()
      website.consentRate = Math.floor(Math.random() * 40) + 60 // 60-100%
      website.visitors = Math.floor(Math.random() * 10000) + 1000

      // Add discovered cookies
      website.cookies = generateMockCookies(website.url)
    }
  }
}

function generateMockCookies(url: string) {
  const domain = url.replace('https://', '').replace('http://', '').split('/')[0]

  return [
    {
      name: '_ga',
      domain,
      category: 'analytics',
      provider: 'Google Analytics',
      description: 'Used to distinguish users and sessions.',
      duration: '2 years'
    },
    {
      name: '_fbp',
      domain,
      category: 'marketing',
      provider: 'Facebook',
      description: 'Facebook Pixel cookie for conversion tracking.',
      duration: '3 months'
    },
    {
      name: 'PHPSESSID',
      domain,
      category: 'necessary',
      provider: 'Website',
      description: 'Preserves user session state across page requests.',
      duration: 'Session'
    }
  ]
}
