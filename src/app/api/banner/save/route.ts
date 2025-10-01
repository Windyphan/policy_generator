import { NextRequest, NextResponse } from 'next/server'

// Mock banner configurations database
let bannerConfigs: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { websiteId, config } = await request.json()

    if (!websiteId || !config) {
      return NextResponse.json(
        { error: 'Website ID and config are required' },
        { status: 400 }
      )
    }

    // Remove any existing config for this website
    bannerConfigs = bannerConfigs.filter(c => c.websiteId !== websiteId)

    // Add the new banner configuration
    const bannerConfig = {
      id: Date.now().toString(),
      websiteId,
      config,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    bannerConfigs.push(bannerConfig)

    return NextResponse.json({
      success: true,
      message: 'Banner configuration saved successfully',
      configId: bannerConfig.id
    })
  } catch (error) {
    console.error('Error saving banner config:', error)
    return NextResponse.json(
      { error: 'Failed to save banner configuration' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const websiteId = searchParams.get('websiteId')

    if (!websiteId) {
      return NextResponse.json({ error: 'Website ID required' }, { status: 400 })
    }

    const config = bannerConfigs.find(c => c.websiteId === websiteId)

    if (!config) {
      return NextResponse.json({ error: 'No banner configuration found' }, { status: 404 })
    }

    return NextResponse.json({ config })
  } catch (error) {
    console.error('Error fetching banner config:', error)
    return NextResponse.json(
      { error: 'Failed to fetch banner configuration' },
      { status: 500 }
    )
  }
}
