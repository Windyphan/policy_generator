import { NextRequest, NextResponse } from 'next/server'

// This would access the same mock database as the main websites route
// In production, this would query your actual database
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const websiteId = params.id

    // In production, you'd verify the user owns this website
    // For now, we'll simulate fetching website data

    // Mock website data with scan status
    const website = {
      id: websiteId,
      name: 'Demo Website',
      url: 'https://example.com',
      status: 'scan_complete',
      scanProgress: 100,
      lastScan: new Date().toISOString(),
      consentRate: 85,
      visitors: 12500,
      cookies: [
        {
          name: '_ga',
          domain: 'example.com',
          category: 'analytics',
          provider: 'Google Analytics',
          description: 'Used to distinguish users and sessions.',
          duration: '2 years'
        },
        {
          name: '_fbp',
          domain: 'example.com',
          category: 'marketing',
          provider: 'Facebook',
          description: 'Facebook Pixel cookie for conversion tracking.',
          duration: '3 months'
        }
      ]
    }

    return NextResponse.json({ website })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch website' },
      { status: 500 }
    )
  }
}
