import { NextRequest, NextResponse } from 'next/server'

// Mock cookie database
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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const websiteId = searchParams.get('websiteId')

    if (!websiteId) {
      return NextResponse.json({ error: 'Website ID required' }, { status: 400 })
    }

    const cookies = websiteCookies.filter(cookie => cookie.websiteId === websiteId)

    return NextResponse.json({ cookies })
  } catch (error) {
    console.error('Error fetching cookies:', error)
    return NextResponse.json(
      { error: 'Failed to fetch cookies' },
      { status: 500 }
    )
  }
}
