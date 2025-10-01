import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { websiteId } = await request.json()

    if (!websiteId) {
      return NextResponse.json(
        { error: 'Website ID required' },
        { status: 400 }
      )
    }

    // In production, this would be your actual CDN URL
    // For development, we'll use the local Next.js server
    const baseUrl = process.env.NODE_ENV === 'production'
      ? 'https://cdn.compliancekit.com'
      : `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}`

    // Generate the dynamic script tag with unique website ID
    const script = `<script src="${baseUrl}/script.js" data-site-id="w_${websiteId}" async></script>`

    return NextResponse.json({
      script,
      siteId: `w_${websiteId}`,
      cdnUrl: `${baseUrl}/script.js`,
      apiBase: `${baseUrl}/api/v1`
    })
  } catch (error) {
    console.error('Error generating script:', error)
    return NextResponse.json(
      { error: 'Failed to generate script' },
      { status: 500 }
    )
  }
}
