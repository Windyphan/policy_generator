import { NextRequest, NextResponse } from 'next/server'

// This would access the same mock database as the main cookies route
let websiteCookies: any[] = [
  {
    id: '1',
    websiteId: '1',
    name: '_ga',
    domain: 'example.com',
    category: 'analytics',
    provider: 'Google Analytics',
    description: 'Used to distinguish users and sessions',
    duration: '2 years'
  },
  {
    id: '2',
    websiteId: '1',
    name: '_fbp',
    domain: 'example.com',
    category: 'marketing',
    provider: 'Facebook',
    description: 'Facebook Pixel cookie for conversion tracking',
    duration: '3 months'
  },
  {
    id: '3',
    websiteId: '1',
    name: 'PHPSESSID',
    domain: 'example.com',
    category: 'necessary',
    provider: 'Website',
    description: 'Preserves user session state across page requests',
    duration: 'Session'
  },
  {
    id: '4',
    websiteId: '1',
    name: '_gid',
    domain: 'example.com',
    category: 'analytics',
    provider: 'Google Analytics',
    description: 'Used to distinguish users',
    duration: '24 hours'
  }
]

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cookieId = params.id
    const { category } = await request.json()

    // Find and update the cookie
    const cookieIndex = websiteCookies.findIndex(cookie => cookie.name === cookieId)

    if (cookieIndex === -1) {
      return NextResponse.json(
        { error: 'Cookie not found' },
        { status: 404 }
      )
    }

    websiteCookies[cookieIndex] = {
      ...websiteCookies[cookieIndex],
      category,
      updatedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      cookie: websiteCookies[cookieIndex]
    })
  } catch (error) {
    console.error('Error updating cookie:', error)
    return NextResponse.json(
      { error: 'Failed to update cookie' },
      { status: 500 }
    )
  }
}
