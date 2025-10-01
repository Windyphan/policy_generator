import { NextRequest, NextResponse } from 'next/server'

// Mock consent records database
let consentRecords: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { site_id, choices, timestamp, user_agent } = body

    if (!site_id || !choices || !timestamp) {
      return NextResponse.json(
        { error: 'Missing required fields: site_id, choices, timestamp' },
        { status: 400 }
      )
    }

    // Get client IP (in production, you might use a service like Cloudflare)
    const ip = request.headers.get('x-forwarded-for') ||
              request.headers.get('x-real-ip') ||
              'unknown'

    // Create consent record
    const consentRecord = {
      id: Date.now().toString(),
      siteId: site_id,
      choices,
      timestamp,
      userAgent: user_agent,
      ip: ip.split(',')[0], // Take first IP if multiple
      createdAt: new Date().toISOString()
    }

    // Store the consent record
    consentRecords.push(consentRecord)

    // In production, you would:
    // 1. Store in database with proper indexing
    // 2. Update analytics/compliance metrics
    // 3. Trigger any necessary webhooks
    // 4. Log for compliance auditing

    console.log('Consent recorded:', {
      siteId: site_id,
      consented: choices.consented,
      categories: choices.categories,
      ip: ip.split(',')[0]
    })

    return NextResponse.json({
      success: true,
      recordId: consentRecord.id
    }, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    })

  } catch (error) {
    console.error('Error recording consent:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function OPTIONS(request: NextRequest) {
  return NextResponse.json({}, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  })
}

// GET endpoint to retrieve consent statistics (for dashboard)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const siteId = searchParams.get('site_id')

    if (!siteId) {
      return NextResponse.json(
        { error: 'Missing site_id parameter' },
        { status: 400 }
      )
    }

    // Filter records for this site
    const siteRecords = consentRecords.filter(r => r.siteId === siteId)

    // Calculate statistics
    const totalRecords = siteRecords.length
    const consentedRecords = siteRecords.filter(r => r.choices.consented).length
    const consentRate = totalRecords > 0 ? Math.round((consentedRecords / totalRecords) * 100) : 0

    // Category breakdown
    const categoryStats = {
      necessary: siteRecords.filter(r => r.choices.categories?.necessary).length,
      analytics: siteRecords.filter(r => r.choices.categories?.analytics).length,
      marketing: siteRecords.filter(r => r.choices.categories?.marketing).length,
      functional: siteRecords.filter(r => r.choices.categories?.functional).length
    }

    return NextResponse.json({
      totalConsents: totalRecords,
      consentRate,
      categoryStats,
      recentConsents: siteRecords
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 10)
        .map(r => ({
          id: r.id,
          consented: r.choices.consented,
          timestamp: r.timestamp,
          categories: r.choices.categories
        }))
    })

  } catch (error) {
    console.error('Error fetching consent stats:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
