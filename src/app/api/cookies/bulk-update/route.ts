import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { websiteId, cookies } = await request.json()

    if (!websiteId || !cookies) {
      return NextResponse.json(
        { error: 'Website ID and cookies are required' },
        { status: 400 }
      )
    }

    // In production, this would update all cookies in the database
    // For now, we'll simulate a successful bulk update

    const updatedCookies = cookies.map((cookie: any) => ({
      ...cookie,
      updatedAt: new Date().toISOString()
    }))

    return NextResponse.json({
      success: true,
      message: 'Cookies updated successfully',
      updatedCount: cookies.length,
      cookies: updatedCookies
    })
  } catch (error) {
    console.error('Error bulk updating cookies:', error)
    return NextResponse.json(
      { error: 'Failed to update cookies' },
      { status: 500 }
    )
  }
}
